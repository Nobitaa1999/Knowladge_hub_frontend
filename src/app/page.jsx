import { Eye, Edit, Trash2 } from 'lucide-react';

async function getData(){
  try {
    const articlesData = await fetch(`http://localhost:4000/auth/articles`, { cache: 'no-store' })
    const articles = await articlesData.json() 
  
    return {
      articles: articles.data
    }
  } catch (error) {
    console.error('Error fetching data:', error);
    return {
      articles: [],
    };
  }
}

// Function to truncate content to 30 words
function truncateContent(content, wordLimit = 30) {
  const words = content.split(' ');
  if (words.length <= wordLimit) {
    return content;
  }
  return words.slice(0, wordLimit).join(' ') + '...';
}

export default async function Home() {
  const { articles } = await getData();
  
  if (articles.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500 text-lg">No data available</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Articles</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((item) => {
            return (
              <div 
                key={item._id} 
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
              >
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-3 line-clamp-2">
                    {item.title}
                  </h2>
                  
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {truncateContent(item.content, 30)}
                  </p>
                  
                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                    <button 
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                      title="View"
                    >
                      <Eye size={20} />
                    </button>
                    
                    <button 
                      className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-200"
                      title="Edit"
                    >
                      <Edit size={20} />
                    </button>
                    
                    <button 
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                      title="Delete"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}