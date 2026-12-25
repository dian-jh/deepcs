---
title: 从托管代码到内核态 Syscall（待写）
sidebar_position: 1
---

# 从托管代码到内核态 Syscall

本篇将拆解 .NET 运行时如何通过 P/Invoke、PAL 层与 Windows / Linux 内核交互，包括虚拟内存保留与提交、线程调度与异步 I/O。
