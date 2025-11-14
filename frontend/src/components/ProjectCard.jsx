import { Link } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
      {project.image && (
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <span className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full mb-2">
          {project.category}
        </span>
        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>
        <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
          <span>📍 {project.location}</span>
          <span className={`px-2 py-1 rounded ${project.status === 'ongoing' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
            {project.status}
          </span>
        </div>
        <Link 
          to={`/projects/${project.id}`} 
          className="text-blue-600 hover:text-blue-800 font-semibold"
        >
          Learn More →
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;
