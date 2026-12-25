.method public hidebysig static void Main() cil managed
{
    .entrypoint
    .maxstack 1
    .locals init (
        [0] object obj
    )

    IL_0000: newobj   instance void [System.Runtime]System.Object::.ctor()
    IL_0005: stloc.0
    IL_0006: ldloc.0
    IL_0007: callvirt instance int32 [System.Runtime]System.Object::GetHashCode()
    IL_000c: call     void [System.Console]System.Console::WriteLine(int32)
    IL_0011: ret
}
