import { useEffect, useMemo, useState } from "react";
import { Alert, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import api from "../api/client";
import TransactionsTable from "../components/TransactionsTable";

const Reports = () => {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [report, setReport] = useState({
    totalIncome: 0,
    totalExpense: 0,
    savings: 0,
    transactions: [],
  });

  const load = async () => {
    const { data } = await api.get(`/reports/${month}`);
    setReport(data);
  };

  useEffect(() => {
    load();
  }, [month]);

  const exportFile = async (type) => {
    const response = await api.get(`/reports/${month}/export/${type}`, { responseType: "blob" });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `report-${month}.${type}`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  };

  const savingsColor = useMemo(
    () => (report.savings >= 0 ? "success.main" : "error.main"),
    [report.savings]
  );

  return (
    <Stack spacing={2}>
      <Typography variant="h5" fontWeight={700}>
        Monthly Reports
      </Typography>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField
          label="Month"
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          InputLabelProps={{ shrink: true }}
        />
        <Button variant="outlined" onClick={() => exportFile("csv")}>
          Export CSV
        </Button>
        <Button variant="outlined" onClick={() => exportFile("pdf")}>
          Export PDF
        </Button>
      </Stack>

      <Paper sx={{ p: 2 }}>
        <Typography>Total Income: ${report.totalIncome.toFixed(2)}</Typography>
        <Typography>Total Expense: ${report.totalExpense.toFixed(2)}</Typography>
        <Typography color={savingsColor}>Savings: ${report.savings.toFixed(2)}</Typography>
        {report.savings < 0 ? (
          <Alert severity="warning" sx={{ mt: 1 }}>
            You spent more than you earned this month.
          </Alert>
        ) : null}
      </Paper>

      <TransactionsTable rows={report.transactions} title={`Transactions for ${month}`} />
    </Stack>
  );
};

export default Reports;
