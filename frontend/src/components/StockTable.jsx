import { Eye, Plus, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { useToast } from "../context/ToastContext";

export default function StockTable({ stocks }) {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const isRealMongoId = (id) => typeof id === "string" && id.length === 24;

  const addToWatchlist = async (stock) => {
    try {
      if (!isRealMongoId(stock._id)) {
        showToast("Demo stock cannot be added. Run npm run seed first.", "error");
        return;
      }

      await api.post("/watchlist", {
        stock: stock._id,
      });

      showToast(`${stock.symbol} added to watchlist`);
    } catch (err) {
      showToast(err.response?.data?.message || "Please login first", "error");
    }
  };

  const addToPortfolio = async (stock) => {
    try {
      if (!isRealMongoId(stock._id)) {
        showToast("Demo stock cannot be added. Run npm run seed first.", "error");
        return;
      }

      await api.post("/portfolio", {
        stock: stock._id,
        quantity: 1,
        buyPrice: stock.currentPrice,
      });

      showToast(`${stock.symbol} added to portfolio`);
    } catch (err) {
      showToast(err.response?.data?.message || "Please login first", "error");
    }
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
      <table className="w-full">
        <thead className="bg-white/5">
          <tr className="text-left text-sm text-slate-400">
            <th className="p-4">Symbol</th>
            <th className="p-4">Company</th>
            <th className="p-4">Sector</th>
            <th className="p-4">Price</th>
            <th className="p-4">Change</th>
            <th className="p-4 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {stocks.map((stock) => (
            <tr
              key={stock._id || stock.symbol}
              className="border-t border-white/10 text-sm text-white"
            >
              <td className="p-4 font-bold">{stock.symbol}</td>
              <td className="p-4">{stock.companyName}</td>
              <td className="p-4 text-slate-400">{stock.sector}</td>
              <td className="p-4">${stock.currentPrice}</td>
              <td
                className={`p-4 font-semibold ${
                  Number(stock.change) >= 0 ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {stock.changePercent}%
              </td>

              <td className="p-4">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => showToast(`${stock.symbol} details page coming next`)}
                    className="rounded-xl bg-white/10 p-2 hover:bg-white/20"
                    title="View"
                  >
                    <Eye size={16} />
                  </button>

                  <button
                    onClick={() => addToWatchlist(stock)}
                    className="rounded-xl bg-yellow-400/10 p-2 text-yellow-300 hover:bg-yellow-400/20"
                    title="Add to watchlist"
                  >
                    <Star size={16} />
                  </button>

                  <button
                    onClick={() => addToPortfolio(stock)}
                    className="rounded-xl bg-emerald-400/10 p-2 text-emerald-300 hover:bg-emerald-400/20"
                    title="Add to portfolio"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
