import { useState, useEffect } from 'react';
import { fetchApi, axiosApi } from './services/api';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // App states
  const [apiMethod, setApiMethod] = useState('fetch'); // 'fetch' | 'axios'
  const [formData, setFormData] = useState({ id: '', name: '', price: '', category: '' });
  const [isEditing, setIsEditing] = useState(false);

  // Get current API service instance
  const api = apiMethod === 'fetch' ? fetchApi : axiosApi;

  // 1. GET Request
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getAll();
      setProducts(data);
    } catch (err) {
      setError(`Failed to fetch via ${apiMethod}: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiMethod]);

  // Handle Input Changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // 2 & 3. POST / PUT Request
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.category) {
      setError("Please fill all fields.");
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      const payload = { 
        ...formData, 
        price: parseFloat(formData.price) 
      };

      if (isEditing) {
        // PUT
        await api.update(formData.id, payload);
      } else {
        // POST (generate id automatically via json-server/UUID)
        // json-server usually handles id if we just omit it, but we can generate one if we want.
        await api.create({
            id: String(Date.now()), // ensures unique id
            ...payload
        });
      }
      
      // Reset form
      setFormData({ id: '', name: '', price: '', category: '' });
      setIsEditing(false);
      
      // Refresh list
      fetchProducts();
    } catch (err) {
      setError(`Failed to save via ${apiMethod}: ${err.message}`);
      setLoading(false);
    }
  };

  const handleEditClick = (product) => {
    setFormData(product);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setFormData({ id: '', name: '', price: '', category: '' });
    setIsEditing(false);
  };

  // 4. DELETE Request
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    
    setLoading(true);
    setError(null);
    try {
      await api.delete(id);
      fetchProducts(); // Refresh list
    } catch (err) {
      setError(`Failed to delete via ${apiMethod}: ${err.message}`);
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Mini App</h1>
        <p>A practical demonstration of API Integration using modern JS & React</p>
      </header>

      <div className="control-panel">
        <div className="toggle-container">
          <span className="toggle-label">API Method:</span>
          <button 
            className={`toggle-btn ${apiMethod === 'fetch' ? 'active' : ''}`}
            onClick={() => setApiMethod('fetch')}
            disabled={loading}
          >
            Fetch API
          </button>
          <button 
            className={`toggle-btn ${apiMethod === 'axios' ? 'active' : ''}`}
            onClick={() => setApiMethod('axios')}
            disabled={loading}
          >
            Axios API
          </button>
        </div>
      </div>

      {error && <div className="error-message">Error: {error}</div>}

      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="name" 
          placeholder="Product Name" 
          value={formData.name} 
          onChange={handleInputChange} 
          disabled={loading}
        />
        <input 
          type="number"
          step="0.01"
          name="price" 
          placeholder="Price" 
          value={formData.price} 
          onChange={handleInputChange} 
          disabled={loading}
        />
        <input 
          type="text" 
          name="category" 
          placeholder="Category" 
          value={formData.category} 
          onChange={handleInputChange} 
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {isEditing ? 'Update Item' : 'Add Item'}
        </button>
        {isEditing && (
            <button type="button" onClick={handleCancelEdit} style={{backgroundColor: '#64748b'}} disabled={loading}>
              Cancel
            </button>
        )}
      </form>

      {loading && !products.length ? (
        <div className="status-message">Loading products...</div>
      ) : (
        <div className="items-grid">
          {products.length === 0 && !loading && (
            <div className="empty-state">No products found. Start by adding one!</div>
          )}
          {products.map(product => (
            <div key={product.id} className="item-card">
              <div className="item-info">
                <h3>{product.name}</h3>
                <div className="price">${product.price.toFixed(2)}</div>
                <div className="category">{product.category}</div>
              </div>
              
              <div className="card-actions">
                <button 
                  className="btn-small btn-edit" 
                  onClick={() => handleEditClick(product)}
                  disabled={loading}
                >
                  Edit
                </button>
                <button 
                  className="btn-small btn-delete" 
                  onClick={() => handleDelete(product.id)}
                  disabled={loading}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
