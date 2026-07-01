import map from '../assets/map.png'
const Deliveryarea = () => {
  return (
   <div className="min-h-screen bg-white font-sans antialiased text-slate-800">

  <main className="max-w-5xl mx-auto px-2 pt-2 pb-2">
    
    <section className="mb-12">
      <div className="flex flex-col items-center mb-6">
        <h1 className="text-2xl font-black text-slate-900 tracking-wide text-center">
          Cities We Deliver In
        </h1>
        <div className="w-12 h-1 bg-[#E3003A] mt-2 rounded-full"></div>
      </div>
      <img src={map}/>
      <div 
  className="grid grid-cols-3 gap-4 overflow-x-auto pb-auto " 
>

        {[
          "Koduvayur", "Nemmara", "Alathur", "Ottappalam", 
          "Triprayar", "Tirur", "Kuttipuram", "Changaramkulam", 
          "Nariparamba", "Edakkara", "Edappal", "Kayamkulam", 
          "Varkala", "Pookkottumpadam", "Thiruvalla", "Pattambi", 
          "Kanhangad", "Ponnani"
        ].map((city, index) => (
          <div 
            key={index} 
            className="relative overflow-hidden flex items-center justify-center min-h-18 px-3 py-4 text-center font-medium bg-white rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-gray-100"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#E3003A]"></div>
            <div className="absolute top-0 right-0 w-4 h-4 bg-linear-to-bl from-[#FF8E9E] to-transparent rounded-bl-sm"></div>
            <span className="text-[15px] font-semibold text-slate-700 leading-tight whitespace-nowrap px-2">
  {city}
</span>

          </div>
          
        ))}
      </div>
    </section>

    <section>
      <div className="flex flex-col items-center mb-6">
        <span className="text-xs font-bold text-amber-500 tracking-widest uppercase mb-1">
          Coming Soon
        </span>
        <h2 className="text-2xl font-black text-slate-900 tracking-wide text-center">
          We Deliver Soon In
        </h2>
        <div className="w-16 h-1 bg-amber-500 mt-2 rounded-full"></div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {[
          "Changanashery", "Pallimukku", "Vadakara"
        ].map((city, index) => (
          <div 
            key={index} 
            className="relative pt-6 pb-4 px-3 text-center bg-[#FFFBEB] rounded-lg border border-amber-200 min-h-19 flex items-center justify-center shadow-[0_2px_6px_rgba(245,158,11,0.04)]"
          >
            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-amber-500 text-white font-bold text-[9px] px-2 py-0.5 rounded shadow-sm whitespace-nowrap tracking-wide">
              Coming Soon
            </div>
            <span className="text-[15px] font-bold text-slate-800 leading-tight wrap-break-word max-w-full">
              {city}
            </span>
          </div>
        ))}
      </div>
    </section>

  </main>
</div>
  )
}

export default Deliveryarea
