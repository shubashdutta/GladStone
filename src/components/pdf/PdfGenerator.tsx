// Invoice PDF using @react-pdf/renderer
import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { padding: 20, backgroundColor: "#fff" },
  section: { marginBottom: 10 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  text: { fontSize: 10 },
  bold: { fontWeight: 700 },
  title: {
    textAlign: "center",
    fontSize: 14,
    marginVertical: 10,
    fontWeight: 700,
  },
  table: {
    display: "flex",
    flexDirection: "column",
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  tableRow: { flexDirection: "row" },
  tableColHeader: {
    width: "14.28%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    backgroundColor: "#f2f2f2",
    padding: 2,
  },
  tableCol: {
    width: "14.28%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 2,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
  },
  footerText: { fontSize: 10, textAlign: "right" },
});

const PdfGenerator: React.FC = () => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <View>
          <Text style={styles.text}>Invoice No.: 364</Text>
          <Text style={styles.text}>Ref/PO: 4525000761</Text>
        </View>
        <View>
          <Text style={styles.text}>Date: 31 Mar 2025</Text>
        </View>
      </View>

      <Text style={styles.title}>Tax Invoice</Text>
      <Text style={[styles.text, { textAlign: "center" }]}>
        TRN: 100605122900003
      </Text>

      <View style={styles.section}>
        <Text style={styles.text}>
          Company Name: Anandes Bakery LLC Sole Proprietorship
        </Text>
        <Text style={styles.text}>
          8257 Anandes Bakery LLC, Plot 1096, Ajman, UAE
        </Text>
        <Text style={styles.text}>TEL: +971 671499999</Text>
        <Text style={styles.text}>TRN: 100247587700003</Text>
      </View>

      <Text style={styles.title}>Invoice For the Month of Mar 2025</Text>

      <View style={styles.table}>
        <View style={styles.tableRow}>
          {[
            "SN",
            "St. Loc",
            "Description",
            "Working Day",
            "Unit Cost",
            "Total Cost",
            "Gross Total",
          ].map((col, i) => (
            <View key={i} style={styles.tableColHeader}>
              <Text style={styles.text}>{col}</Text>
            </View>
          ))}
        </View>
        {[
          [
            "1",
            "UNI01",
            "House Keeping staff-With Anandes-Mar-2025",
            "409",
            "58.06",
            "23,746.54",
            "23,746.54",
          ],
          [
            "2",
            "UNI02",
            "House Keeping-Mar-2025 Gladstone",
            "182",
            "51.61",
            "9,393.02",
            "9,393.02",
          ],
          [
            "",
            "UNI03",
            "Packing Staff-Mar-2025 Gladstone-with Anandes",
            "116",
            "58.06",
            "6,734.96",
            "6,734.96",
          ],
        ].map((row, i) => (
          <View key={i} style={styles.tableRow}>
            {row.map((cell, j) => (
              <View key={j} style={styles.tableCol}>
                <Text style={styles.text}>{cell}</Text>
              </View>
            ))}
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.text}>Item Count: 3</Text>
        <Text style={styles.text}>Total: 39,874.52</Text>
      </View>

      <View style={styles.footerRow}>
        <View>
          <Text style={styles.footerText}>PO Total: 39,874.52</Text>
          <Text style={styles.footerText}>Sub Total: 39,874.52</Text>
          <Text style={styles.footerText}>VAT 5.00%: 1,993.73</Text>
          <Text style={styles.footerText}>Net Amount: 41,868.25</Text>
          <Text style={styles.footerText}>Currency: AED</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.text}>
          Note: Cheque in favor of Gladstone Hospitality Services LLC.
        </Text>
        <Text style={styles.text}>Account Details: 1015599921021</Text>
        <Text style={styles.text}>IBAN: AE520260001015599921201</Text>
        <Text style={styles.text}>Bank Name: Emirates NBD</Text>
      </View>

      <Text style={[styles.text, { marginTop: 20 }]}>
        For Gladstone Hospitality Services LLC.
      </Text>
    </Page>
  </Document>
);

export default PdfGenerator;
