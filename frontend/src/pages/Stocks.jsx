import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../api/client";
import StockTable from "../components/StockTable";
import { mockStocks } from "../data/mock";

export default function Stocks() {
  const [stocks, setStocks] = useState(mockStocks);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        setLoading(true);

        const res = await api.get("/stocks");

        if (res.data && res.data.length > 0) {
          setStocks(res.data);
        } else {
          setStocks(mockStocks);
          setError("No stocks found in database. Showing demo stocks.");
        }
      } catch (err) {
        console.error("Failed to fetch stocks:", err);

        setStocks(mockStocks);
        setError("Backend connection failed. Showing demo stocks.");
      } finally {
        setLoading(false);
      }
    };

    fetchStocks();
  }, []);

  const filtered = stocks.filter((s) =>
    `${s.symbol} ${s.companyName}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-black text-white">All Stocks</h1>

          <p className="text-slate-400">
            Browse market instruments and build your portfolio.
          </p>
        </div>

        <div className="relative w-full md:w-96">
          <Search
            className="absolute left-4 top-3.5 text-slate-500"
            size={18}
          />

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search AAPL, Tesla..."
            className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-white outline-none focus:border-emerald-400/50"
          />
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/10 p-4 text-sm text-yellow-300">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-400 border-t-transparent"></div>
        </div>
      ) : (
        <StockTable stocks={filtered} />
      )}
    </div>
  );
}
