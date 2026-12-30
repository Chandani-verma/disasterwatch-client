export default function Safety() {
  const sections = [
    {
      title: "Before a flood or heavy rainfall",
      items: [
        "Keep emergency numbers and a first-aid kit ready",
        "Keep mobile phones charged",
        "Know your nearest shelter location",
        "Move valuables and documents to a higher place",
      ],
    },
    {
      title: "During a flood",
      items: [
        "Move to higher ground immediately",
        "Avoid walking or driving through moving water",
        "Turn off electricity and gas if water enters your home",
        "Follow official alerts, do not spread rumours",
      ],
    },
    {
      title: "During a landslide warning",
      items: [
        "Move away from steep slopes and drainage paths",
        "Watch for cracks in the ground or tilting trees and poles",
        "Evacuate immediately if instructed by authorities",
      ],
    },
    {
      title: "After the disaster",
      items: [
        "Avoid entering damaged buildings",
        "Do not drink flood water, use safe or bottled water",
        "Report any injuries or missing people to authorities",
      ],
    },
  ];

  return (
    <div className="page">
      <h2>Safety Instructions</h2>
      {sections.map((s) => (
        <div className="card" key={s.title}>
          <h3 style={{ fontSize: "1rem" }}>{s.title}</h3>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {s.items.map((item) => <li key={item} style={{ marginBottom: 6 }}>{item}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}