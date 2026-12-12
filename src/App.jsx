import './App.css'

function App() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      features: ['10 users included', '2 GB of storage', 'Email support', 'Help center access'],
      button: 'Sign up for free',
      outline: true,
    },
    {
      name: 'Pro',
      price: '$15',
      features: ['20 users included', '10 GB of storage', 'Priority email support', 'Help center access'],
      button: 'Get started',
      outline: false,
    },
    {
      name: 'Enterprise',
      price: '$29',
      features: ['30 users included', '15 GB of storage', 'Phone and email support', 'Help center access'],
      button: 'Contact us',
      outline: false,
    },
  ]

  return (
    <main className="min-h-screen bg-white text-[#374151]">
    


      <section className="border-t border-slate-200 px-6">
        <nav className="mx-auto flex h-[75px] max-w-[1170px] items-center justify-between text-[#4b5563]">
          <div className="text-[18px] font-bold">Company name</div>
          <div className="flex items-center gap-5 text-[15px] underline underline-offset-2">
            <a href="#features">Features</a>
            <a href="#enterprise">Enterprise</a>
            <a href="#support">Support</a>
            <a href="#pricing">Pricing</a>
          </div>
        </nav>

        <div className="mx-auto max-w-[1170px] pb-10 text-center">
          <h3 id="pricing" className="mb-3 text-[38px] font-bold leading-tight text-[#111827]">Pricing</h3>
          <p className="mx-auto mb-[18px] max-w-[1200px] text-[18px] leading-7 text-[#94a3b8]">
            Quickly build an effective pricing table for your potential customers with this Bootstrap example. It&apos;s built with default Bootstrap components and utilities<br className="hidden lg:block" /> with little customization.
          </p>

          <div className="grid grid-cols-3 gap-7">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className="overflow-hidden rounded-md border border-slate-300 bg-white text-center shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
              >
                <div className="border-b border-slate-200 bg-white py-[10px] text-[22px] text-[#4b5563]">
                  {plan.name}
                </div>
                <div className="px-2 pb-4 pt-[18px]">
                  <p className="mb-4 text-[40px] font-bold leading-none text-[#374151]">
                    {plan.price} <span className="font-normal text-[#64748b]">/ mo</span>
                  </p>
                  <ul className="mb-4 space-y-1 text-[16px] leading-[24px] text-[#64748b]">
                    {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                  <button
                    className={`h-11 w-full rounded-md text-[16px] ${
                      plan.outline
                        ? 'border border-[#60a5fa] bg-white text-[#3b82f6]'
                        : 'border border-[#2563eb] bg-[#2563eb] text-white'
                    }`}
                  >
                    {plan.button}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
