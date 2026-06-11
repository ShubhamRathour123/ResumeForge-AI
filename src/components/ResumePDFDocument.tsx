import { Document, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import type { ResumeData } from '@/types/resume';

const styles = StyleSheet.create({
  page: { width: 595.28, minHeight: 841.89, paddingTop: 36, paddingRight: 42, paddingBottom: 36, paddingLeft: 42, fontFamily: 'Helvetica', fontSize: 10, color: '#0f172a', lineHeight: 1.35 },
  header: { borderBottomWidth: 1, borderBottomColor: '#cbd5e1', paddingBottom: 10, marginBottom: 12 },
  name: { fontSize: 22, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0 },
  contact: { marginTop: 6, color: '#475569', fontSize: 9 },
  section: { marginBottom: 12 },
  sectionTitle: { fontSize: 9, fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: 5 },
  row: { marginBottom: 8 },
  rowHeader: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  title: { fontSize: 11, fontWeight: 700 },
  meta: { fontSize: 9, color: '#475569' },
  paragraph: { fontSize: 10 },
  bullet: { flexDirection: 'row', gap: 5, marginTop: 2 },
  bulletDot: { width: 8 },
  bulletText: { flex: 1 },
  inline: { fontSize: 10, color: '#1e293b' }
});

export function ResumePDFDocument({ resume }: { resume: ResumeData }) {
  const contact = [resume.personalInfo.email, resume.personalInfo.phone, resume.personalInfo.location, resume.personalInfo.linkedin, resume.personalInfo.portfolio].filter(Boolean).join(' | ');

  return (
    <Document title={`${resume.personalInfo.fullName || 'Resume'} CV`}>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{resume.personalInfo.fullName || 'Your Name'}</Text>
          <Text style={styles.contact}>{contact}</Text>
        </View>
        {resume.summary && <Section title="Summary"><Text style={styles.paragraph}>{resume.summary}</Text></Section>}
        {resume.skills.length > 0 && <Section title="Skills"><Text style={styles.inline}>{resume.skills.filter(Boolean).join(' | ')}</Text></Section>}
        {resume.experience.length > 0 && (
          <Section title="Experience">
            {resume.experience.map(item => (
              <View key={item.id} style={styles.row}>
                <View style={styles.rowHeader}>
                  <Text style={styles.title}>{item.position || 'Role'} at {item.company || 'Company'}</Text>
                  <Text style={styles.meta}>{item.startDate} - {item.current ? 'Present' : item.endDate}</Text>
                </View>
                {item.bullets.filter(Boolean).map((bullet, index) => <Bullet key={`${item.id}-${index}`}>{bullet}</Bullet>)}
              </View>
            ))}
          </Section>
        )}
        {resume.projects.length > 0 && <Section title="Projects">{resume.projects.map(project => <View key={project.id} style={styles.row}><Text style={styles.title}>{project.name}</Text><Text style={styles.meta}>{project.technologies.filter(Boolean).join(', ')}</Text></View>)}</Section>}
        {resume.education.length > 0 && <Section title="Education">{resume.education.map(item => <Text key={item.id} style={styles.paragraph}>{item.degree}, {item.institution}</Text>)}</Section>}
        {resume.certifications.length > 0 && <Section title="Certifications">{resume.certifications.map(item => <Text key={item.id} style={styles.paragraph}>{item.name} - {item.issuer}</Text>)}</Section>}
        {resume.languages.length > 0 && <Section title="Languages"><Text style={styles.inline}>{resume.languages.filter(Boolean).join(', ')}</Text></Section>}
      </Page>
    </Document>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <View style={styles.section}><Text style={styles.sectionTitle}>{title}</Text>{children}</View>;
}

function Bullet({ children }: { children: string }) {
  return <View style={styles.bullet}><Text style={styles.bulletDot}>•</Text><Text style={styles.bulletText}>{children}</Text></View>;
}
