"use client";
import { useEffect, useState } from "react";

type Expense = {
  id: number;
  date: string;
  amount: number;
  category: string;
  note: string;
};

const STORAGE_KEY = "expenses_v1";

export default function Page() {
  const [items, setItems] = useState<Expense[]>([]);
  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    note: "",
  });

  // Load từ localStorage khi mở trang
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  // Lưu vào localStorage mỗi khi items đổi
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(form.amount);
    if (!form.date || isNaN(amount)) return;
    setItems((prev) => [
      ...prev,
      {
        id: Date.now(),
        date: form.date,
        amount,
        category: form.category.trim(),
        note: form.note.trim(),
      },
    ]);
    setForm({ date: "", amount: "", category: "", note: "" });
  };

  const total = items.reduce((s, it) => s + it.amount, 0);

  return (
    <main className="min-h-screen p-6 max-w-3xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Sổ chi tiêu</h1>

      <form onSubmit={add} className="grid grid-cols-2 gap-3">
        <input
          type="date"
          className="border rounded p-2"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          required
        />
        <input
          type="number"
          step="0.01"
          placeholder="Số tiền"
          className="border rounded p-2"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          required
        />
        <input
          placeholder="Danh mục"
          className="border rounded p-2"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <input
          placeholder="Ghi chú"
          className="border rounded p-2"
          value={form.note}
          onChange={(e) => setForm({ ...form, note: e.target.value })}
        />
        <button className="col-span-2 bg-white/10 border rounded p-2 hover:bg-white/20">
          Thêm
        </button>
      </form>

      <div className="border rounded">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">Ngày</th>
              <th className="p-2">Số tiền</th>
              <th className="p-2">Danh mục</th>
              <th className="p-2">Ghi chú</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} className="border-b">
                <td className="p-2">{it.date}</td>
                <td className="p-2">{it.amount.toLocaleString()}</td>
                <td className="p-2">{it.category}</td>
                <td className="p-2">{it.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xl font-semibold">Tổng: {total.toLocaleString()}</p>
    </main>
  );
}
