import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";
import api from "../api/client";

const createInitialForm = () => ({
  amount: "",
  type: "expense",
  category: "",
  date: new Date().toISOString().slice(0, 10),
  description: "",
});

const TransactionForm = ({ open, onClose, onSuccess, editItem }) => {
  const [form, setForm] = useState(createInitialForm());
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    if (editItem) {
      setForm({
        amount: String(editItem.amount),
        type: editItem.type,
        category: editItem.category?._id || "",
        date: editItem.date.slice(0, 10),
        description: editItem.description || "",
      });
    } else {
      setForm(createInitialForm());
    }
  }, [open, editItem]);

  useEffect(() => {
    if (!open) return;
    const loadCategories = async () => {
      const { data } = await api.get(`/categories?type=${form.type}`);
      setCategories(data);
    };
    loadCategories();
  }, [form.type, open]);

  const handleSubmit = async () => {
    try {
      setError("");
      const payload = { ...form, amount: Number(form.amount) };

      if (editItem) await api.put(`/transactions/${editItem._id}`, payload);
      else await api.post("/transactions", payload);

      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save transaction");
    }
  };

  const handleAddCategory = async () => {
    const categoryName = newCategory.trim();
    if (!categoryName) return;
    const { data } = await api.post("/categories", { name: categoryName, type: form.type });
    setCategories((prev) => [...prev, data]);
    setForm((prev) => ({ ...prev, category: data._id }));
    setNewCategory("");
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{editItem ? "Edit Transaction" : "Add Transaction"}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} mt={1}>
          {error ? <Alert severity="error">{error}</Alert> : null}

          <TextField
            label="Amount"
            type="number"
            value={form.amount}
            onChange={(e) => setForm((prev) => ({ ...prev, amount: e.target.value }))}
            fullWidth
          />

          <FormControl fullWidth>
            <InputLabel>Type</InputLabel>
            <Select
              label="Type"
              value={form.type}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, type: e.target.value, category: "" }))
              }
            >
              <MenuItem value="income">Income</MenuItem>
              <MenuItem value="expense">Expense</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Category</InputLabel>
            <Select
              label="Category"
              value={form.category}
              onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
            >
              {categories.map((cat) => (
                <MenuItem key={cat._id} value={cat._id}>
                  {cat.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Stack direction="row" spacing={1}>
            <TextField
              label="Custom Category"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              fullWidth
            />
            <Button variant="outlined" onClick={handleAddCategory}>
              Add
            </Button>
          </Stack>

          <TextField
            label="Date"
            type="date"
            value={form.date}
            onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
            InputLabelProps={{ shrink: true }}
            fullWidth
          />

          <TextField
            label="Description"
            value={form.description}
            onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
            fullWidth
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TransactionForm;
