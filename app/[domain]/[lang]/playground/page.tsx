import PlaygroundPage from "@/components/playground/playgroundPage";
import { DashboardShell } from "@/components/shell";
import { SiteFooter } from "@/components/site-footer";
import { getDictionary } from "@/get-dictionary";

// Utilisez la fonction de transformation pour obtenir les données séparées pour chaque ID unique

export default async function CsvPage({
  params: { lang, domain },
}: {
  params: { lang: any; domain: string };
}) {
  const dictionary = await getDictionary(lang);

  return (
    <DashboardShell>
      <div className=" w-full">
        <PlaygroundPage />
      </div>
      <SiteFooter
        className="mt-5 border-t"
        translation={dictionary.Footer}
        domain={domain.replace("%3A", ":")}
        lang={lang}
      />
    </DashboardShell>
  );
}

// const CsvPage = () => {
//   const [file, setFile] = useState(null);
//   const [selectedHeaders, setSelectedHeaders] = useState([]);

//   const handleFileChange = (event) => {
//     setFile(event.target.files[0]);
//   };

//   const handleFileUpload = async () => {
//     if (file) {
//       const formData = new FormData();
//       formData.append('csvFile', file);

//       try {
//         const response = await fetch('http://localhost:8000/api/upload-csv', {
//           method: 'POST',
//           body: formData,
//         });

//         if (response.ok) {
//           const data = await response.json();
//           setSelectedHeaders(data);
//         } else {
//           console.error('Error: Unable to upload CSV file.');
//         }
//       } catch (error) {
//         console.error('Error:', error);
//       }
//     }
//   };
//   const allDates: Date[] = selectedHeaders.map((obj) => new Date(obj.date));
//   const actual_date_values = selectedHeaders.map((obj) => obj.quantity);
//   const option = {

//     color: ["#273045", "#4fa7de"],
//     xAxis: {
//         type: "category",
//         data: allDates,
//         axisLabel: {
//             formatter: function (value: any) {
//                 // Function formatter
//                 return new Date(value).toLocaleDateString("en-US", {
//                     month: "short",
//                     day: "numeric",
//                     year: "numeric",
//                 });
//             },
//         },
//     },
//     tooltip: {
//         trigger: "axis",
//     },
//     yAxis: {
//         type: "value",
//     },
//     series: [
//         {
//             name: "Actual",
//             data: actual_date_values,
//             type: "line",
//             smooth: true,
//         },

//     ],
//     legend: {
//         data: ["Actual", "Forecast"],
//     },
//     dataZoom: [
//         {
//             // type: 'inside',
//             // startvalue: 0,
//             start: 0,
//             end: 100
//         },
//         // {
//         //     start:
//         //         1 +
//         //         parseInt(
//         //             (
//         //                 (100 * actual_data.length) /
//         //                 (forecast_data.length + actual_data.length)
//         //             ).toFixed(0)
//         //         ),
//         //     end: 100,
//         // },
//     ],
//   };
// console.log(selectedHeaders)

//   return (
//     <div className="container mx-auto mt-10 p-6 border rounded-lg shadow-lg">
//       <h1 className="text-3xl mb-6">Import CSV File</h1>
//       <input
//         type="file"
//         name="csvFile"
//         accept=".csv"
//         onChange={handleFileChange}
//         className="border rounded p-2 mr-2"
//       />
//       <button type="button" onClick={handleFileUpload} className="bg-blue-500 text-white px-4 py-2 rounded">
//         Upload
//       </button>

//       {selectedHeaders.length > 0 && (
//         <div>
//           <ReactEcharts option={option} opts={{ renderer: 'svg' }} />
//         </div>
//       )}
//     </div>

//   );
// };

// export default CsvPage;
