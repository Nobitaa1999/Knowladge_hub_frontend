export default function ViewModal({ item, onClose }) {
  console.log(item);
    return (
      <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4">
        <div className="bg-white rounded-lg p-6 max-w-2xl w-full">
          <h2 className="text-2xl font-bold mb-4">{item.title}</h2>
  
          <p className="text-sm text-gray-600 mb-3">
            By {item.createdBy.firstName} {item.createdBy.lastName}
          </p>
  
          <div className="mb-4">
            <p className="text-gray-800 leading-relaxed">{item.content}</p>
          </div>

          <div className="flex gap-3">
            {
              item.tags.map((tag,ind)=>{
                return(
                  <div key={ind} className="px-2 py-1 bg-green-200 text-green-300 rounded-3xl border-[1px] border-green-300">
                    {tag}
                  </div>
                )
              })
            }
          </div>
  
          <div className="mt-6 flex justify-end">
            <button
              className="px-4 py-2 bg-gray-800 text-white rounded"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }
  