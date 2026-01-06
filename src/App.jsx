import React, { useReducer, useEffect, useState } from 'react';
import { postsReducer, initialState } from './reducer/postsReducer';
import { fetchPosts } from './api/postsApi';
import FilterForm from './components/FilterForm';
import PostList from './components/PostList';
import './index.css';

function App() {
  const [state, dispatch] = useReducer(postsReducer, initialState);
  const [filterText, setFilterText] = useState('');

  useEffect(() => {
    const loadPosts = async () => {
      dispatch({ type: 'FETCH_START' });
      try {
        const data = await fetchPosts();
        dispatch({ type: 'FETCH_SUCCESS', payload: data });
      } catch (err) {
        dispatch({ type: 'FETCH_ERROR', payload: err.message });
      }
    };

    loadPosts();
  }, []);

  const handleFilterChange = (text) => {
    setFilterText(text);
  };

  const filteredPosts = state.posts.filter((post) =>
    post.title.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Post Dashboard</h1>
      <FilterForm filterText={filterText} onFilterChange={handleFilterChange} />

      {state.loading && <p className="loading">Loading posts...</p>}

      {state.error && <p className="error">Error: {state.error}</p>}

      {!state.loading && !state.error && filteredPosts.length === 0 && (
        <p className="empty">No posts found.</p>
      )}

      {!state.loading && !state.error && filteredPosts.length > 0 && (
        <PostList posts={filteredPosts} />
      )}
    </div>
  );
}

export default App;