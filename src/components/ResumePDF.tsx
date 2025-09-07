import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Font,
} from '@react-pdf/renderer';

// Optional: register a custom font for better matching (Helvetica is OK though)
Font.register({
  family: 'Helvetica-Bold',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/helvetica/v6/6aUu9-Helveticabold.ttf' }
  ]
});

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 10,
    padding: 30,
    lineHeight: 1.6,
    color: '#333',
  },
  section: {
    marginBottom: 14,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 6,
  },
  contact: {
    fontSize: 9,
    textAlign: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    textAlign: 'center',
    marginBottom: 6,
    paddingBottom: 2,
    textTransform: 'uppercase',
  },
  experienceItem: {
    marginBottom: 8,
  },
  experienceHeader: {
    fontSize: 10,
    fontWeight: 'bold',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  roleLine: {
    fontSize: 10,
    fontStyle: 'italic',
    marginBottom: 2,
  },
  listItem: {
    fontSize: 9,
    marginLeft: 10,
    marginBottom: 2,
  },
  eduItem: {
    marginBottom: 6,
  },
  skillText: {
    fontSize: 9,
    marginTop: 4,
    textAlign: 'left',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  achievementItem: {
    fontSize: 9,
    marginLeft: 10,
    marginBottom: 2,
  },

  inlineSkillText: {
    fontSize: 9,
    lineHeight: 1.5,
    textAlign: 'left',
  },
});

const ResumePDF = ({ data }: { data: any }) => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.section}>
          <Text style={styles.header}>{data.name}</Text>
          <Text style={styles.title}>{data.title}</Text>
          <Text style={styles.contact}>
            {data.contact.phone} • {data.contact.email} • {data.contact.linkedin} • {data.contact.location}
          </Text>
        </View>

        {/* Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Summary</Text>
          <Text style={{ fontSize: 9 }}>{data.summary}</Text>
        </View>

        {/* Experience */}
        {data.experience && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experience</Text>
            {data.experience.map((exp: any, idx: number) => (
              <View key={idx} style={styles.experienceItem}>
                <View style={styles.experienceHeader}>
                  <Text>{exp.company}</Text>
                  <Text>{exp.dates}</Text>
                </View>
                <Text style={styles.roleLine}>{exp.title} — {exp.location}</Text>
                {exp.description.map((point: string, i: number) => (
                  <Text key={i} style={styles.listItem}>• {point}</Text>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* Education */}
        {data.education && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            {data.education.map((edu: any, idx: number) => (
              <View key={idx} style={styles.eduItem}>
                <Text style={{ fontWeight: 'bold' }}>{edu.university}</Text>
                <Text>{edu.degree} | {edu.dates}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Key Achievements */}
        {data.achievements && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Key Achievements</Text>
            {data.achievements.map((ach: string, i: number) => (
              <Text key={i} style={styles.achievementItem}>• {ach}</Text>
            ))}
          </View>
        )}

        {/* Skills */}
        {data.skills && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills</Text>
              <Text style={styles.inlineSkillText}>
                {data.skills.join(' \u2022 ')} {/* Use bullet (•) instead of dot if preferred */}
              </Text>
          </View>
        )}
      </Page>
    </Document>
  );
};

export default ResumePDF;

export const ResumePDFTemplate2 = ({ data }: { data: any }) => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={[styles.section, { borderBottomWidth: 2, borderBottomColor: '#000', paddingBottom: 6 }]}>
          <Text style={styles.header}>{data.name}</Text>
          <Text style={styles.title}>{data.title}</Text>
          <Text style={styles.contact}>
            {data.contact.phone} • {data.contact.email} • {data.contact.linkedin} • {data.contact.location}
          </Text>
        </View>

        {/* Summary */}
        <View style={styles.section}>
          <Text style={{ fontSize: 9, textAlign: 'center' }}>{data.summary}</Text>
        </View>

        {/* Professional Experience */}
        {data.experience && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Professional Experience</Text>
            {data.experience.map((exp: any, idx: number) => (
              <View key={idx} style={styles.experienceItem}>
                <View style={styles.experienceHeader}>
                  <Text>{exp.company}</Text>
                  <Text>{exp.dates}</Text>
                </View>
                <Text style={styles.roleLine}>{exp.title} — {exp.location}</Text>
                {exp.description.map((point: string, i: number) => (
                  <Text key={i} style={styles.listItem}>• {point}</Text>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* Education */}
        {data.education && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            {data.education.map((edu: any, idx: number) => (
              <View key={idx} style={styles.eduItem}>
                <Text style={{ fontWeight: 'bold' }}>{edu.university}</Text>
                <Text>{edu.degree} | {edu.dates}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Key Achievements */}
        {data.achievements && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Key Achievements</Text>
            {data.achievements.map((ach: string, i: number) => (
              <Text key={i} style={styles.achievementItem}>• {ach}</Text>
            ))}
          </View>
        )}

        {/* Skills & Others */}
        {data.skills && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>SKILLS & OTHERS</Text>
            <Text style={styles.inlineSkillText}>
              <Text style={{ fontWeight: 'bold' }}>Skills: </Text>
              {data.skills.join(' • ')}
            </Text>
          </View>
        )}
      </Page>
    </Document>
  );
};