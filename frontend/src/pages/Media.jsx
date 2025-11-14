import { useState, useEffect } from 'react';
import { mediaAPI } from '../services/api';

const Media = () => {
  const [mediaItems, setMediaItems] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMedia = async () => {
      try {
        const response = await mediaAPI.getAll();
        setMediaItems(response.data);
      } catch (error) {
        console.error('Error fetching media:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMedia();
  }, []);

  const filteredMedia = filter === 'all' 
    ? mediaItems 
    : mediaItems.filter(item => item.media_type === filter);

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-5xl font-bold text-center mb-12">Media Gallery</h1>

      {/* Filter Tabs */}
      <div className="flex justify-center gap-4 mb-12">
        <button
          onClick={() => setFilter('all')}
          className={`px-6 py-2 rounded-lg font-semibold transition ${
            filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter('photo')}
          className={`px-6 py-2 rounded-lg font-semibold transition ${
            filter === 'photo' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Photos
        </button>
        <button
          onClick={() => setFilter('video')}
          className={`px-6 py-2 rounded-lg font-semibold transition ${
            filter === 'video' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Videos
        </button>
        <button
          onClick={() => setFilter('press')}
          className={`px-6 py-2 rounded-lg font-semibold transition ${
            filter === 'press' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Press Releases
        </button>
      </div>

      {/* Media Grid */}
      {loading ? (
        <p className="text-center text-xl">Loading media...</p>
      ) : filteredMedia.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredMedia.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              {item.thumbnail && (
                <img src={item.thumbnail} alt={item.title} className="w-full h-48 object-cover" />
              )}
              <div className="p-4">
                <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mb-2">
                  {item.media_type}
                </span>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-xl text-gray-600">No media items found.</p>
      )}
    </div>
  );
};

export default Media;
