function PromptHistory({ history }) {
  if (!history.length) return null;

  return (
    <div className="mt-8 max-w-4xl mx-auto">
      <h3 className="text-xl font-bold mb-4 text-blue-800">Prompt History</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {history.map((item, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center"
          >
            <img
              src={item.url}
              alt={`Generated from "${item.prompt}"`}
              className="w-full h-48 object-cover rounded-lg"
            />
            <p className="mt-2 text-sm text-gray-700 text-center">{item.prompt}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PromptHistory;
