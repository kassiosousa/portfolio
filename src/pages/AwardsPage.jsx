import AwardsCard from "../components/AwardsCard";

function AwardsPage() {
  return (
      <main className="flex-1 p-6">
        <section className="pt-10 md:pt-0 items-center gap-4">
          <div className="col-span-3">
            <h1 className="text-4xl font-bold text-white">Awards</h1>
            <h2 className="text-xl text-[#00C2FF]">Recognitions and awards</h2>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-4 gap-4 mt-10 items-center text-center">
          <AwardsCard 
            // awardImg="/portfolio/jobs.png" 
            title="Top 300 Startups - Inovativa Brasil - Reservaí"
            project="Reservaí"
            description="
              Awards given to the top 300 startups selected for the Inovativa Brasil program, 
              recognizing innovation and potential for growth in the Brazilian startup ecosystem.
            "
          />
          <AwardsCard 
            // awardImg="/portfolio/jobs.png" 
            title="Best Game Design - Festival Guarnice de Cinema"
            project="Desert Mirage - OPS Game Studio"
            description="
              Awarded for outstanding game design at the Festival Guarnice de Cinema.
            "
          />
          <AwardsCard 
            // awardImg="/portfolio/jobs.png" 
            title="Best Arte - Festival Guarnice de Cinema"
            project="Desert Mirage - OPS Game Studio"
            description="
              Awarded for outstanding game art at the Festival Guarnice de Cinema.
            "
          />
        </section>

      </main>
  );
}

export default AwardsPage;
