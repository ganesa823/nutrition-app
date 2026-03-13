"use client";

import { FolderKanban, Layers, BookOpen } from "lucide-react";

export default function ParaPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <FolderKanban className="w-6 h-6 text-violet-500" />
          PARA ダッシュボード
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Projects, Areas, Resources, Archives を管理
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <section className="card p-6">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-4">
            <Layers className="w-5 h-5 text-blue-500" />
            Areas（エリア）
          </h2>
          <p className="text-sm text-gray-400">
            Phase 2で実装予定: エリアの追加・管理
          </p>
        </section>

        <section className="card p-6">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-emerald-500" />
            Resources（リソース）
          </h2>
          <p className="text-sm text-gray-400">
            Phase 2で実装予定: リソースの追加・管理
          </p>
        </section>
      </div>
    </div>
  );
}
