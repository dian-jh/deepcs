using System;

namespace DeepCS.ObjectLayout;

public static class Program
{
    public static void Main()
    {
        object obj = new object();
        Console.WriteLine(obj.GetHashCode());
    }
}
