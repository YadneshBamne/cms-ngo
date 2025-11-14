import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
      {blog.image && (
        <img 
          src={blog.image} 
          alt={blog.title} 
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <div className="text-sm text-gray-500 mb-2">
          {formatDate(blog.created_at)} • By {blog.author_name}
        </div>
        <h3 className="text-xl font-bold mb-3">{blog.title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">
          {blog.content.substring(0, 150)}...
        </p>
        <Link 
          to={`/blog/${blog.id}`} 
          className="text-blue-600 hover:text-blue-800 font-semibold"
        >
          Read More →
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;
