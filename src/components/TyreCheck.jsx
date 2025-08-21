// import React, { useState } from "react";

// const TyreCheck = () => {
//   const [image, setImage] = useState(null);
//   const [error, setError] = useState("");
//   const [result, setResult] = useState(null);

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     setResult(null);

//     if (!file) {
//       setError("Please upload a tyre image.");
//       return;
//     }

//     if (!file.type.startsWith("image/")) {
//       setError("Invalid file type. Please select an image.");
//       return;
//     }

//     const imageUrl = URL.createObjectURL(file);
//     setImage(imageUrl);
//     setError("");

//     // Simulate AI result
//     setTimeout(() => {
//       setResult({
//         status: "Moderate Risk",
//         issues: ["Tread wear", "Cracks", "Bulges"],
//         suggestion: "Replace tyre within 2-3 weeks",
//       });
//     }, 1500);
//   };

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
//         AI Tyre Safety Detection
//       </h2>

//       <div className="bg-white p-6 rounded-xl shadow text-center">
//         <p className="mb-4 font-medium">Upload tyre image</p>
//         <input
//           type="file"
//           accept="image/*"
//           onChange={handleImageUpload}
//           className="mb-4 block mx-auto"
//         />

//         {error && <p className="text-red-500 mb-4">{error}</p>}

//         {image && (
//           <img
//             src={image}
//             alt="Tyre Preview"
//             className="mx-auto max-h-60 mb-4 rounded shadow"
//           />
//         )}

//         {result ? (
//           <div className="text-left bg-gray-50 p-4 rounded">
//             <h3 className="text-xl font-semibold text-red-600 mb-2">
//               Result: {result.status}
//             </h3>
//             <ul className="list-disc pl-5 text-gray-700">
//               {result.issues.map((issue, i) => (
//                 <li key={i}>{issue}</li>
//               ))}
//             </ul>
//             <p className="mt-3 font-medium text-blue-700">
//               Suggestion: {result.suggestion}
//             </p>
//           </div>
//         ) : (
//           image && <p className="text-gray-500">AI is scanning image...</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default TyreCheck;


import React, { useState } from "react";

const TyreCheck = () => {
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/")) {
      setError("Please upload a valid tyre image.");
      return;
    }
    setError("");
    setImage(URL.createObjectURL(file));
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
        AI Tyre Safety Detection
      </h1>

      <div className="bg-white p-6 rounded-lg shadow-lg text-center">
        <label className="block text-lg font-semibold mb-4">
          Upload tyre image
        </label>
        <input type="file" accept="image/*" onChange={handleUpload} className="mb-4" />
        {error && <p className="text-red-500 mb-2">{error}</p>}

        {image && (
          <img src={image} alt="Uploaded tyre" className="mx-auto mb-4 max-h-64 rounded" />
        )}

        <div className="mt-6 text-left">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">AI scans for:</h3>
          <ul className="list-disc list-inside text-gray-700">
            <li>Tread wear</li>
            <li>Cracks</li>
            <li>Bulges</li>
          </ul>

          {image && (
            <div className="mt-6 p-4 bg-blue-50 rounded border border-blue-300">
              <h4 className="text-lg font-semibold text-blue-700 mb-2">Result:</h4>
              <p className="text-gray-700">Tyre is <strong>Safe</strong> ✅</p>
              <p className="text-sm text-gray-500">*This is a simulated result.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TyreCheck;





