
const ResumeTemplate2 = ({ data }: { data: any }) => {
  if (!data) return null;

  console.log('this is a resume data', data);

  return (
    <div className="bg-white p-12 max-w-4xl mx-auto font-sans text-gray-800 text-[14px] leading-relaxed border border-gray-300 shadow">
      {/* Name and Contact */}
      <div className="text-center pb-4 mb-6 border-b-2 border-black">
        <h1 className="text-2xl font-extrabold uppercase tracking-wide">{data.name}</h1>
        <p className="mt-1 text-lg font-medium">{data.title}</p>
        <p className="text-sm text-gray-600">{data.contact.phone} • {data.contact.email} • <a href={`https://${data.contact.linkedin}`} className="text-blue-600 hover:underline">{data.contact.linkedin}</a> • {data.contact.location}</p>
      </div>

      {/* Summary */}
      <div className="mb-6 text-center">
        <p className="text-sm">{data.summary}</p>
      </div>

      {/* Experience */}
      {data?.experience && (
        <div className="mb-6">
          <h2 className="uppercase text-black font-bold border-b-2 border-black pb-1 mb-2 text-[16px] text-center">Professional Experience</h2>
          {data?.experience?.map((exp: any, idx: number) => (
            <div key={idx} className="mb-4">
              <div className="flex justify-between text-[15px] font-semibold">
                <span>{exp.company}</span>
                <span className="text-right text-gray-600">{exp.dates}</span>
              </div>
              <div className="italic text-[14px] text-black">{exp.title} — {exp.location}</div>
              <ul className="list-disc list-inside text-sm text-gray-700 mt-1 space-y-1">
                {exp?.description?.map((point: string, i: number) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {data.education && (
        <div className="mb-6">
          <h2 className="text-black font-semibold border-b-2 border-black pb-1 mb-2 text-[16px] text-center">Education</h2>
          {data?.education?.map((edu: any, idx: number) => (
            <div key={idx} className="mb-2">
              <div className="text-sm font-medium">{edu.university}</div>
              <div className="text-sm text-gray-600">{edu.degree}</div>
              <div className="text-sm text-gray-600 italic">{edu.dates}</div>
            </div>
          ))}
        </div>
      )}

      {/* Key Achievements */}
      {data.achievements && (
        <div className="mb-6">
          <h2 className="text-black font-semibold border-b-2 border-black pb-1 mb-2 text-[16px] text-center">Key Achievements</h2>
          <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
            {data?.achievements?.map((ach: string, idx: number) => (
              <li key={idx}>{ach}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Skills */}
      {data.skills && (
        <div className="mb-6">
          <h2 className="uppercase text-black font-semibold border-b-2 border-black pb-1 mb-2 text-[16px] text-center">SKILLS & OTHERS</h2>
          <div>
            <span className="font-semibold">Skills:</span> <span className="text-sm text-gray-700">{data?.skills?.join(' · ')}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeTemplate2;