import { useEffect, useState } from "react";
import { Button, Stack, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import api from "../api/client";
import TransactionForm from "../components/TransactionForm";
import TransactionsTable from "../components/TransactionsTable";

const Transactions = () => {
  const [rows, setRows] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const load = async () => {
    const { data } = await api.get("/transactions");
    setRows(data);
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    await api.delete(`/transactions/${id}`);
    load();
  };

  return (
    <Stack spacing={2}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h5" fontWeight={700}>
          Manage Transactions
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setEditItem(null);
            setOpenForm(true);
          }}
        >
          Add Transaction
        </Button>
      </Stack>

      <TransactionsTable
        rows={rows}
        onEdit={(item) => {
          setEditItem(item);
          setOpenForm(true);
        }}
        onDelete={remove}
      />

      <TransactionForm
        open={openForm}
        editItem={editItem}
        onClose={() => setOpenForm(false)}
        onSuccess={load}
      />
    </Stack>
  );
};

export default Transactions;
