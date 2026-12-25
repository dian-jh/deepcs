---
title: 一个对象在 CLR 堆上占多少字节？
sidebar_position: 1
---

# 一个对象在 CLR 堆上占多少字节？

> 本节作为全书样板章节，演示如何在纯 Markdown 中零 `import` 使用内存布局图、外部代码对照、交互步进与源码溯源组件。

在 64 位 CoreCLR 上执行 `new object()` 时，托管堆上实际分配的并不是 0 字节，而是 **24 字节**。

## 1. 64 位空对象的内存布局

点击或悬停下方任意内存区块，可以查看偏移量、大小与用途：

<MemoryLayout
  title="new object() 在 64 位 CoreCLR 堆上的布局"
  arch="x64"
  startOffset={-8}
  fields={[
    {
      name: 'ObjHeader (SyncBlockIndex)',
      bytes: 8,
      type: 'uint64 (低 32 位有效)',
      color: 'gray',
      desc: '位于对象引用地址之前（-0x08），用于存放同步块索引、HashCode 缓存与 ThinLock 锁信息。',
    },
    {
      name: 'MethodTable*',
      bytes: 8,
      type: 'void*',
      color: 'blue',
      desc: '对象引用指针（objref）真正指向的位置（+0x00），指向该类型的 MethodTable 元数据。',
    },
    {
      name: '最小实例占位 (Padding)',
      bytes: 8,
      type: 'reserved',
      color: 'dashed',
      desc: '即使类型没有任何实例字段，GC 也要求堆对象主体至少能容纳一个指针大小（用于重定位/空闲列表），因此总计 24 字节。',
    },
  ]}
/>

参考 CoreCLR 源码定义：

<SourceRef repo="runtime" path="src/coreclr/vm/object.h" label="CoreCLR object.h" />

## 2. 从 C# 到 IL：对象创建的真实指令

下方代码直接从仓库的 `examples/01-object-layout/` 目录自动加载，可切换 **标签页** 或 **并排对照** 模式：

<CodeCompare
  title="C# 源码 vs IL 反编译"
  defaultMode="split"
  files={[
    { path: '01-object-layout/Program.cs', label: 'C# 源码' },
    { path: '01-object-layout/Program.il', label: 'IL 指令' },
  ]}
/>

## 3. `newobj` 在运行时的分配步进演示

<StepPlayer
  title="CLR 托管堆快速路径（Bump Pointer）分配过程"
  steps={[
    {
      title: '读取线程分配上下文',
      summary: 'JIT 编译后的快速路径直接从当前线程的 alloc_context 读取 alloc_ptr 与 alloc_limit。',
      state: [
        { label: 'alloc_ptr', value: '0x00000210_00010000', highlight: true },
        { label: 'alloc_limit', value: '0x00000210_00012000' },
        { label: '所需大小', value: '24 bytes (0x18)' },
      ],
    },
    {
      title: '边界检查与指针递增',
      summary: '判断 alloc_ptr + 24 <= alloc_limit；满足条件则直接移动指针，无需加锁，也不触发 OS syscall。',
      state: [
        { label: '新 alloc_ptr', value: '0x00000210_00010018', badge: '+24B', highlight: true },
        { label: '新对象起始', value: '0x00000210_00010000' },
        { label: '是否加锁', value: '否（线程私有段）' },
      ],
    },
    {
      title: '写入 MethodTable* 并返回引用',
      summary: '在偏移 +0x08 处写入 MethodTable 指针，并将该地址作为对象引用返回给调用方。',
      state: [
        { label: 'ObjHeader (-0x08)', value: '0x00000000_00000000' },
        { label: 'MethodTable* (+0x00)', value: 'MT(System.Object)', highlight: true },
        { label: '返回引用 (objref)', value: '0x00000210_00010008', badge: 'RAX' },
      ],
    },
  ]}
/>

<DeepDive title="底层深潜：为什么引用指针指向 MethodTable* 而不是 ObjHeader？">

在绝大多数代码路径中（虚方法分发、接口转换、类型检查 `is`/`as`），CLR 最频繁访问的是 `MethodTable*` 与紧随其后的实例字段，而 `ObjHeader` 只在加锁或计算默认哈希码时才需要访问。

把 `objref` 直接指向 `MethodTable*`，可以让所有 `mov rax, [rcx]`（读取 MethodTable）免去额外的偏移量计算，从而在 CPU 指令级别减少开销。

</DeepDive>
