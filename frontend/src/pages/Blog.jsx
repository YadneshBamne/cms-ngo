import { useState, useEffect } from 'react';
import BlogCard from '../components/BlogCard';
import { blogAPI } from '../services/api';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await blogAPI.getAll();
        setBlogs(response.data);
      } catch (error) {
        console.error('Error fetching blogs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-5xl font-bold text-center mb-12">Our Blog</h1>
      
      <p className="text-center text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
        Read about our latest projects, success stories, and insights on creating positive social impact.
      </p>

      {loading ? (
        <p className="text-center text-xl">Loading blogs...</p>
      ) : blogs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      ) : (
        <p className="text-center text-xl text-gray-600">No blog posts available yet.</p>
      )}
    </div>
  );
};

export default Blog;
