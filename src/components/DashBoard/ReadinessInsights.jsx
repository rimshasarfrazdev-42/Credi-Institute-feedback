export default function ReadinessInsights() {
  return (
    <div className="flex flex-col w-full h-full p-4 mt-4 bg-white border shadow-sm lg:p-6 Readiness Insights rounded-xl hover:shadow-md border-tertiary/10">
      <h2 className="text-xl font-semibold text-secondary">Readiness Insights</h2>
      <p className="mt-1 text-sm text-tertiary">Provider credential completeness and verification status</p>
      <div className="mt-6 space-y-5">
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]"></span>
              <span className="text-[14px] text-subtext">Verified & Ready</span>
            </div>
            <span className="text-[14px] text-subtext">
              142 providers <span className="ml-2 text-tertiary">(76%)</span>
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-tertiary/15">
            <div className="h-full rounded-full bg-[#22C55E]" style={{ width: '76%' }}></div>
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D7AE0B]"></span>
              <span className="text-[14px] text-subtext">Pending Verification</span>
            </div>
            <span className="text-[14px] text-subtext">
              32 providers <span className="ml-2 text-tertiary">(17%)</span>
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-tertiary/15">
            <div className="h-full rounded-full bg-[#D7AE0B]" style={{ width: '17%' }}></div>
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]"></span>
              <span className="text-[14px] text-subtext ">Expired or Missing</span>
            </div>
            <span className="text-[14px] text-subtext ">
              12 providers <span className="ml-2 text-tertiary">(7%)</span>
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-tertiary/15">
            <div className="h-full rounded-full bg-[#EF4444]" style={{ width: '7%' }}></div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-6">
        <img src="/Dashboard/colourCode.svg" alt="Armour Icon" />
        <p className="text-[12px] text-tertiary">Color codes reflect credential completeness and expiration status</p>
      </div>
    </div>
  );
}
