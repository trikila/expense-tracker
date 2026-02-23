import { useEffect, useState } from "react";
import { Alert, Paper, Stack, Typography } from "@mui/material";
import api from "../api/client";
import SummaryCards from "../components/SummaryCards";
import ChartsPanel from "../components/ChartsPanel";
import TransactionsTable from "../components/TransactionsTable";

const Dashboard = () => {
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    recentTransactions: [],
  });
  const [charts, setCharts] = useState({
    monthlyIncomeExpense: [],
    categoryWiseExpense: [],
    trendAnalysis: [],
  });
  const [insights, setInsights] = useState(null);

  useEffect(() => {
    const load = async () => {
      const [summaryRes, chartRes, insightRes] = await Promise.all([
        api.get("/analytics/dashboard"),
        api.get("/analytics/charts"),
        api.get("/analytics/insights"),
      ]);
      setSummary(summaryRes.data);
      setCharts(chartRes.data);
      setInsights(insightRes.data);
    };
    load();
  }, []);

  return (
    <Stack spacing={2}>
      <SummaryCards
        totalIncome={summary.totalIncome}
        totalExpense={summary.totalExpense}
        balance={summary.balance}
      />

      {insights ? (
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6">Financial Insights</Typography>
          <Typography>
            Highest spending category: {insights.highestSpendingCategory.category} ($
            {insights.highestSpendingCategory.amount.toFixed(2)})
          </Typography>
          <Typography>Savings rate: {insights.savingsRate.toFixed(2)}%</Typography>
          {insights.savingsRate < 0 ? (
            <Alert severity="warning" sx={{ mt: 1 }}>
              Your expenses are higher than your income.
            </Alert>
          ) : null}
        </Paper>
      ) : null}

      <ChartsPanel charts={charts} />
      <TransactionsTable rows={summary.recentTransactions} title="Recent Transactions" />
    </Stack>
  );
};

export default Dashboard;
