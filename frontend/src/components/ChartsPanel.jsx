import { Box, Paper, Typography } from "@mui/material";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const COLORS = ["#0f766e", "#b45309", "#2563eb", "#be123c", "#7c3aed", "#0369a1"];

const ChartsPanel = ({ charts }) => (
  <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", xl: "1fr 1fr" } }}>
    <Paper sx={{ p: 2, height: 340 }}>
      <Typography variant="h6">Monthly Income vs Expense</Typography>
      <ResponsiveContainer width="100%" height="90%">
        <AreaChart data={charts.monthlyIncomeExpense}>
          <defs>
            <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#16a34a" stopOpacity={0.7} />
              <stop offset="95%" stopColor="#16a34a" stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#dc2626" stopOpacity={0.7} />
              <stop offset="95%" stopColor="#dc2626" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Area type="monotone" dataKey="income" stroke="#16a34a" fill="url(#incomeGradient)" />
          <Area type="monotone" dataKey="expense" stroke="#dc2626" fill="url(#expenseGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </Paper>

    <Paper sx={{ p: 2, height: 340 }}>
      <Typography variant="h6">Category-wise Expense</Typography>
      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie data={charts.categoryWiseExpense} dataKey="value" nameKey="_id" outerRadius={110} label>
            {charts.categoryWiseExpense.map((entry, index) => (
              <Cell key={entry._id} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </Paper>

    <Paper sx={{ p: 2, height: 340, gridColumn: { xs: "span 1", xl: "span 2" } }}>
      <Typography variant="h6">Trend Analysis (Daily Net)</Typography>
      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={charts.trendAnalysis.map((item) => ({ date: item._id, net: item.net }))}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="net" stroke="#1d4ed8" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </Paper>
  </Box>
);

export default ChartsPanel;
