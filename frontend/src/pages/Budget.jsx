import { useEffect, useMemo, useState } from "react";
import { Alert, Button, LinearProgress, Paper, Stack, TextField, Typography } from "@mui/material";
import api from "../api/client";

const Budget = () => {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [amount, setAmount] = useState("");
  const [state, setState] = useState({ amount: 0, used: 0, remaining: 0, exceeded: false });

  const load = async () => {
    const { data } = await api.get(`/budgets/${month}`);
    setState(data);
    setAmount(String(data.amount || ""));
  };

  useEffect(() => {
    load();
  }, [month]);

  const saveBudget = async () => {
    await api.post("/budgets", { month, amount: Number(amount) || 0 });
    load();
  };

  const progress = useMemo(() => {
    if (!state.amount) return 0;
    return Math.min(100, (state.used / state.amount) * 100);
  }, [state]);

  return (
    <Stack spacing={2}>
      <Typography variant="h5" fontWeight={700}>
        Budget Tracking
      </Typography>

      <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
        <TextField
          label="Month"
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          InputLabelProps={{ shrink: true }}
        />
        <TextField
          label="Monthly Budget"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <Button variant="contained" onClick={saveBudget}>
          Set Budget
        </Button>
      </Stack>

      <Paper sx={{ p: 2 }}>
        <Typography>Budget: ${state.amount.toFixed(2)}</Typography>
        <Typography>Used: ${state.used.toFixed(2)}</Typography>
        <Typography>Remaining: ${state.remaining.toFixed(2)}</Typography>
        <LinearProgress
          variant="determinate"
          value={progress}
          color={state.exceeded ? "error" : "primary"}
          sx={{ mt: 1, height: 10, borderRadius: 5 }}
        />
        {state.exceeded ? (
          <Alert severity="warning" sx={{ mt: 2 }}>
            Budget exceeded for {month}.
          </Alert>
        ) : null}
      </Paper>
    </Stack>
  );
};

export default Budget;
