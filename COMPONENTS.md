# 写作与公共组件速查表（给作者与 AI 使用）

写书时**只需要关注 `docs/` 和 `examples/` 两个目录**，无需修改框架代码，也无需在 Markdown 里写任何 `import`。

---

## 1. 目录与文章组织规则

- 所有章节放在 `docs/` 下；文件夹即“篇”，`.md` 文件即“节”。
- 文件/文件夹前缀编号（如 `01-`、`02-`）或在文件头部的 `sidebar_position` 决定排序。
- 文件夹内可放 `_category_.json` 设置篇章标题：
  ```json
  { "label": "第一篇 · CLR 与内存布局", "position": 2, "collapsed": false }
  ```
- 真实可运行的示例代码放在 `examples/<章节名>/` 下；静态插图放在 `static/img/` 下。

---

## 2. 全局可用公共组件（直接写标签即可，无需 import）

### `<MemoryLayout>` — 可交互内存布局图
```mdx
<MemoryLayout
  title="对象内存分布"
  arch="x64"
  startOffset={-8}
  fields={[
    { name: 'ObjHeader', bytes: 8, type: 'uint64', color: 'gray', desc: '同步块索引' },
    { name: 'MethodTable*', bytes: 8, type: 'void*', color: 'blue', desc: '类型元数据指针' },
    { name: 'Padding', bytes: 8, color: 'dashed', desc: '对齐填充' },
  ]}
/>
```
可选颜色 `color`：`'blue' | 'purple' | 'green' | 'amber' | 'red' | 'gray' | 'dashed'`。

### `<CodeCompare>` — 多代码切换 / 并排对照
**方式 A：直接读取 `examples/` 中的真实文件**
```mdx
<CodeCompare
  title="C# vs IL"
  defaultMode="split"
  files={[
    { path: '01-object-layout/Program.cs', label: 'C# 源码' },
    { path: '01-object-layout/Program.il', label: 'IL 指令' },
  ]}
/>
```
（支持可选 `region: '片段名'`，自动截取文件中的 `#region 片段名 ... #endregion`。）

**方式 B：直接内联代码**
```mdx
<CodeCompare
  tabs={[
    { label: 'C#', language: 'csharp', code: 'var x = 1 + 2;' },
    { label: 'x64 ASM', language: 'nasm', code: 'mov eax, 3' },
  ]}
/>
```

### `<StepPlayer>` — 可交互步进演进图（GC / 栈帧 / Syscall / 编译器管线）
```mdx
<StepPlayer
  title="GC 标记阶段"
  steps={[
    {
      title: '从根集合出发',
      summary: '扫描线程栈、静态字段与寄存器。',
      state: [
        { label: 'Root', value: 'objA', highlight: true },
        { label: 'MarkBit', value: '1', badge: '已标记' },
      ],
    },
  ]}
/>
```

### `<Figure>` — 增强插图（支持点击放大与暗黑模式适配）
```mdx
<Figure src="/img/gc-heap.svg" caption="图 1-1：托管堆分代结构" width="80%" invertInDark />
```

### `<DeepDive>` — 底层深潜折叠块
```mdx
<DeepDive title="底层深潜：查看 JIT 汇编细节">
这里放较硬核的补充内容，默认折叠。
</DeepDive>
```

### `<SourceRef>` — CoreCLR / Roslyn / Linux 源码直达徽章
```mdx
<SourceRef repo="runtime" path="src/coreclr/vm/object.h" lines="120-160" />
<SourceRef repo="roslyn" path="src/Compilers/CSharp/Portable/Syntax/SyntaxTree.cs" />
```

### Mermaid 图表（原生支持）
直接写 ` ```mermaid ` 代码块即可绘制流程图、时序图、状态机图。
