import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../api/client";
import { useToast } from "../context/ToastContext";
import { money } from "../utils/money";

export default function Portfolio() {
  const { showToast } = useToast();

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPortfolio = async () => {
    try {
      setLoading(true);
      const res = await api.get("/portfolio");
      setRows(res.data);
    } catch (error) {
      showToast(
        error.response?.data?.message || "Failed to load portfolio",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (id) => {
    try {
      await api.delete(`/portfolio/${id}`);
      setRows((prev) => prev.filter((item) => item._id !== id));
      showToast("Portfolio item removed");
    } catch (error) {
      showToast(
        error.response?.data?.message || "Failed to remove item",
        "error",
      );
    }
  };

  useEffect(() => {
    fetchPortfolio();
  }, []);

  if (loading) {
    return <div className="text-slate-400">Loading portfolio...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black text-white">My Portfolio</h1>
        <p className="text-slate-400">
          Your active holdings with investment and profit/loss calculations.
        </p>
      </div>

      <div className="glass overflow-hidden rounded-3xl">
        {rows.length === 0 ? (
          <div className="p-8 text-center text-slate-400">
            No portfolio items yet.
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-white/[0.03] text-xs uppercase text-slate-400">
              <tr>
                <th className="px-6 py-4">Stock</th>
                <th>Qty</th>
                <th>Buy Price</th>
                <th>Current</th>
                <th>P/L</th>
                <th></th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/10">
              {rows.map((item) => {
                const stock = item.stock;
                const pnl = item.pnl || 0;

                return (
                  <tr key={item._id} className="hover:bg-white/[0.03]">
                    <td className="px-6 py-4">
                      <b className="text-white">{stock.symbol}</b>
                      <p className="text-slate-400">{stock.companyName}</p>
                    </td>

                    <td className="text-slate-300">{item.quantity}</td>
                    <td className="text-slate-300">{money(item.buyPrice)}</td>
                    <td className="text-slate-300">
                      {money(stock.currentPrice)}
                    </td>

                    <td
                      className={
                        pnl >= 0 ? "text-emerald-400" : "text-rose-400"
                      }
                    >
                      {pnl >= 0 ? "+" : ""}
                      {money(pnl)}
                    </td>

                    <td>
                      <button
                        onClick={() => deleteItem(item._id)}
                        className="text-slate-500 hover:text-rose-400"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
