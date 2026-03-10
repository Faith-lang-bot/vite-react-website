import React from 'react';
import styles from "./Team.module.css";

function Team() {
  const meetingImage = "https://images.unsplash.com/photo-1758873269317-51888e824b28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG1lZXRpbmclMjBkaXZlcnNlfGVufDF8fHx8MTc3Mjc0NDMyNHww&ixlib=rb-4.1.0&q=80&w=1080";

  const members = [
    { initial: "AR", name: "Alex Rivera", role: "Creative Director", color: "#6366f1" },
    { initial: "JK", name: "Jordan Kim", role: "Lead Developer", color: "#a855f7" },
    { initial: "MP", name: "Maya Patel", role: "UX Designer", color: "#ec4899" },
    { initial: "ST", name: "Sam Torres", role: "Marketing Lead", color: "#ef4444" },
    { initial: "CL", name: "Chris Lee", role: "Project Manager", color: "#f59e0b" },
    { initial: "DO", name: "Dana Osei", role: "Brand Strategist", color: "#10b981" },
  ];

  return (
    <section className={styles.teamsContainer}>

      <div className={styles.teamsHeader}>
        <h1 className={styles.mainTitle}>Meet the Team</h1>
        <p className={styles.subTitle}>Talented humans who love what they do.</p>
      </div>

      <div className={styles.teamsContent}>
        {members.map((member, index) => (
          <div className={styles.teamItem} key={index}>
            <div className={styles.initialBox} style={{ backgroundColor: member.color }}>
              {member.initial}
            </div>
            <h2>{member.name}</h2>
            <p>{member.role}</p>
          </div>
        ))}
      </div>

      <div className={styles.teamImageWrapper}>
        <img src={meetingImage} alt='Team Collaboration' className={styles.meetingImg}/>
      </div>

    </section>
  );
}

export default Team;