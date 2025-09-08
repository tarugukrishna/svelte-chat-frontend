import React, { useEffect, useState } from 'react';
import axios from 'axios';

function HulkCrud() {
  const [hulks, setHulks] = useState([]);
  const [form, setForm] = useState({ name: '', power: '' });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchHulks();
  }, []);

  const fetchHulks = async () => {
    const res = await axios.get('/api/hulks');
    setHulks(res.data);
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (editId) {
      await axios.put(`/api/hulks/${editId}`, form);
    } else {
      await axios.post('/api/hulks', form);
    }
    setForm({ name: '', power: '' });
    setEditId(null);
    fetchHulks();
  };

  const handleEdit = hulk => {
    setForm({ name: hulk.name, power: hulk.power });
    setEditId(hulk.id);
  };

  const handleDelete = async id => {
    await axios.delete(`/api/hulks/${id}`);
    fetchHulks();
  };

  return (
    <div>
      <h2>Hulk CRUD</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
        <input name="power" value={form.power} onChange={handleChange} placeholder="Power" required />
        <button type="submit">{editId ? 'Update' : 'Create'}</button>
      </form>
      <ul>
        {hulks.map(hulk => (
          <li key={hulk.id}>
            {hulk.name} ({hulk.power})
            <button onClick={() => handleEdit(hulk)}>Edit</button>
            <button onClick={() => handleDelete(hulk.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HulkCrud;
