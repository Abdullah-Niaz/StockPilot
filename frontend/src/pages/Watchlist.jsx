import { Star, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../api/client";
import { useToast } from "../context/ToastContext";
import { money } from "../utils/money";

export default function Watchlist() {
  const { showToast } = useToast();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWatchlist = async () => {
    try {
      setLoading(true);
      const res = await api.get("/watchlist");
      setItems(res.data);
    } catch (error) {
      showToast(
        error.response?.data?.message || "Failed to load watchlist",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (id) => {
    try {
      await api.delete(`/watchlist/${id}`);
      setItems((prev) => prev.filter((item) => item._id !== id));
      showToast("Removed from watchlist");
    } catch (error) {
      showToast(
        error.response?.data?.message || "Failed to remove item",
        "error",
      );
    }
  };

  useEffect(() => {
    fetchWatchlist();
  }, []);

  if (loading) {
    return <div className="text-slate-400">Loading watchlist...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black text-white">Watchlist</h1>
        <p className="text-slate-400">
          Stocks you are monitoring before buying.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="glass rounded-3xl p-8 text-center text-slate-400">
          No watchlist stocks yet.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => {
            const stock = item.stock;
            const up = Number(stock.change) >= 0;

            return (
              <div key={item._id} className="glass card-hover rounded-3xl p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-black text-white">
                      {stock.symbol}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {stock.companyName}
                    </p>
                  </div>

                  <Star
                    className="text-yellow-300"
                    fill="currentColor"
                    size={20}
                  />
                </div>

                <div className="mt-6 flex items-end justify-between">
                  <p className="text-2xl font-bold text-white">
                    {money(stock.currentPrice)}
                  </p>

                  <p className={up ? "text-emerald-400" : "text-rose-400"}>
                    {up ? "+" : ""}
                    {stock.changePercent}%
                  </p>
                </div>

                <button
                  onClick={() => removeItem(item._id)}
                  className="mt-5 flex items-center gap-2 rounded-xl bg-red-500/10 px-4 py-2 text-sm text-red-300 hover:bg-red-500/20"
                >
                  <Trash2 size={16} />
                  Remove
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
