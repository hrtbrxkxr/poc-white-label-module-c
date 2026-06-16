"use client";

import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

interface ModuleAppProps {
  companyId: string;
  path?: string;
}

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 30_000 } } });

/**
 * Module C entry point — exposed via Module Federation as "./ModuleApp".
 * Module C MUST NOT import from Module A or Module B.
 */
export default function ModuleApp({ companyId, path = "/" }: ModuleAppProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Module C</h1>
        <p className="text-gray-500">Company: {companyId} | Path: {path}</p>
        <p className="rounded bg-purple-50 p-4 text-purple-800">
          Module C is ready. Implement your features here following the same
          pattern as Module A.
        </p>
      </div>
    </QueryClientProvider>
  );
}
