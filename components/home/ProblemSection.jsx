import React from 'react'
import {
  motion,
} from "framer-motion";
const ProblemSection = () => {
  const problems = [
    {
      title: "Low Productivity",
      stat: "20–40% lower",
      desc: "Average Indian farm yields are 20–40% lower than global standards (FAO).",
    },
    {
      title: "Seed Quality Issues",
      stat: "25% farmers affected",
      desc: "Nearly 25% of farmers use low-quality or counterfeit seeds due to lack of verified sources (ICAR).",
    },
    {
      title: "Market Access Gaps",
      stat: "30–50% less income",
      desc: "Small farmers earn 30–50% less by relying on middlemen instead of direct markets (NITI Aayog).",
    },
    {
      title: "Knowledge Gap",
      stat: "60% lack info",
      desc: "Around 60% of farmers lack access to growth guides, pest management, or AI-driven advisories (World Bank).",
    },
  ];

  return (
    <section className="relative border-t-4 rounded-t-[500px]  border-yellow-300 bg-gradient-to-b from-white to-green-50 py-20 pt-28 px-6 sm:px-12">
      <div className="max-w-6xl mx-auto text-center">
        {/* Powerful Opening Line */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-green-800"
        >
          🌾 Over{" "}
          <span className="text-green-600">80% of smallholder farmers</span> in
          rural India struggle with limited access to quality seeds, fair
          markets, and reliable information.
        </motion.h2>

        {/* Problems Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {problems.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white shadow-lg rounded-2xl p-6 border-2 border-teal-600 hover:shadow-2xl transition-all duration-300"
            >
              <h3 className="text-lg font-semibold text-green-700">
                {p.title}
              </h3>
              <p className="text-2xl font-bold text-green-900 mt-2">{p.stat}</p>
              <p className="text-gray-600 mt-3">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Closing Line */}
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-xl font-medium text-gray-700 max-w-3xl mx-auto"
        >
          ❌ Despite these challenges, there is no single unified platform to
          empower farmers with trusted seed recommendations, verified nurseries,
          and AI-driven growth insights.
          <br />✅ That’s why we created{" "}
          <span className="font-bold text-green-700">AgroSeed+</span>.
        </motion.p>
      </div>
    </section>
  );
};

export default ProblemSection