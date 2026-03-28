'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PDFDownloadLink, Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';
import { ArrowLeft, Download, CheckCircle } from 'lucide-react';

// Register fonts for PDF
Font.register({
  family: 'Roboto',
  fonts: [
    { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf', fontWeight: 300 },
    { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-regular-webfont.ttf', fontWeight: 400 },
    { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-medium-webfont.ttf', fontWeight: 500 },
    { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-bold-webfont.ttf', fontWeight: 700 },
  ],
});

// Register Montserrat for headings
Font.register({
  family: 'Montserrat',
  fonts: [
    { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-medium-webfont.ttf', fontWeight: 600 },
    { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-bold-webfont.ttf', fontWeight: 700 },
  ],
});

// Styles untuk PDF
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    padding: 40,
    fontFamily: 'Roboto',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    borderBottomWidth: 2,
    borderBottomColor: '#3B82F6',
    borderBottomStyle: 'solid',
    paddingBottom: 20,
  },
  logoContainer: {
    width: 120,
    height: 50,
    backgroundColor: '#3B82F6',
    borderRadius: 5,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    color: 'white',
    fontSize: 16,
    fontFamily: 'Montserrat',
    fontWeight: 'bold',
  },
  companyDetails: {
    alignItems: 'flex-end',
  },
  companyName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  companyInfo: {
    fontSize: 10,
    color: '#4B5563',
    marginBottom: 2,
  },
  invoiceTitle: {
    fontSize: 28,
    marginBottom: 20,
    fontFamily: 'Montserrat',
    fontWeight: 'bold',
    color: '#1F2937',
  },
  section: {
    margin: 0,
    marginBottom: 20,
    padding: 0,
  },
  sectionTitle: {
    fontSize: 16,
    marginBottom: 10,
    fontWeight: 'bold',
    fontFamily: 'Montserrat',
    color: '#3B82F6',
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    borderBottomStyle: 'solid',
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    borderBottomStyle: 'solid',
    paddingBottom: 8,
    paddingTop: 8,
  },
  label: {
    width: '40%',
    fontWeight: 'bold',
    color: '#4B5563',
  },
  value: {
    width: '60%',
    color: '#1F2937',
  },
  estimationSection: {
    backgroundColor: '#F9FAFB',
    padding: 15,
    borderRadius: 5,
    marginTop: 10,
    marginBottom: 20,
  },
  estimationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Montserrat',
    color: '#3B82F6',
    marginBottom: 10,
  },
  estimationRow: {
    flexDirection: 'row',
    paddingBottom: 8,
    paddingTop: 8,
  },
  estimationLabel: {
    width: '40%',
    fontWeight: 'bold',
    color: '#4B5563',
  },
  estimationValue: {
    width: '60%',
    fontWeight: 'bold',
    color: '#1F2937',
  },
  footer: {
    marginTop: 40,
    fontSize: 10,
    color: '#6B7280',
    textAlign: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    borderTopStyle: 'solid',
    paddingTop: 20,
  },
  thankyouNote: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#3B82F6',
    marginBottom: 5,
    textAlign: 'center',
  },
});

// Komponen PDF
const InvoicePDF = ({ data }: { data: any }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Header dengan Logo dan Detail Perusahaan */}
      <View style={styles.headerContainer}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>ZK TECHNO</Text>
        </View>
        <View style={styles.companyDetails}>
          <Text style={styles.companyName}>ZK Techno Solutions</Text>
          <Text style={styles.companyInfo}>contact@zktechno.com | +62 812 3456 7890</Text>
          <Text style={styles.companyInfo}>Jl. Teknologi No. 123, Jakarta Selatan</Text>
          <Text style={styles.companyInfo}>www.zktechno.com</Text>
        </View>
      </View>
      
      <Text style={styles.invoiceTitle}>Invoice Proyek</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informasi Klien</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Nama:</Text>
          <Text style={styles.value}>{data?.clientInfo?.name || '-'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{data?.clientInfo?.email || '-'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Telepon:</Text>
          <Text style={styles.value}>{data?.clientInfo?.phone || '-'}</Text>
        </View>
        {data?.clientInfo?.company && (
          <View style={styles.row}>
            <Text style={styles.label}>Perusahaan:</Text>
            <Text style={styles.value}>{data.clientInfo.company}</Text>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Detail Proyek</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Judul Proyek:</Text>
          <Text style={styles.value}>{data?.projectInfo?.title || '-'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Jenis Proyek:</Text>
          <Text style={styles.value}>{data?.projectInfo?.type || '-'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Budget:</Text>
          <Text style={styles.value}>{data?.projectInfo?.budget || '-'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Timeline:</Text>
          <Text style={styles.value}>{data?.projectInfo?.timeline || '-'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Prioritas:</Text>
          <Text style={styles.value}>{data?.projectInfo?.priority || '-'}</Text>
        </View>
        {data?.projectInfo?.techStack && (
          <View style={styles.row}>
            <Text style={styles.label}>Tech Stack:</Text>
            <Text style={styles.value}>{typeof data.projectInfo.techStack === 'string' ? 
              data.projectInfo.techStack : 
              Array.isArray(data.projectInfo.techStack) ? 
                data.projectInfo.techStack.join(', ') : 
                '-'}</Text>
          </View>
        )}
        {data?.projectInfo?.workModel && (
          <View style={styles.row}>
            <Text style={styles.label}>Model Kerja:</Text>
            <Text style={styles.value}>{data.projectInfo.workModel}</Text>
          </View>
        )}
        
        {data?.projectInfo?.description && (
          <View style={styles.row}>
            <Text style={styles.label}>Deskripsi:</Text>
            <Text style={styles.value}>{data.projectInfo.description}</Text>
          </View>
        )}
        
        {data?.projectInfo?.features && data.projectInfo.features.length > 0 && (
          <View style={styles.row}>
            <Text style={styles.label}>Fitur:</Text>
            <Text style={styles.value}>{data.projectInfo.features.join(', ')}</Text>
          </View>
        )}
      </View>

      <View style={styles.estimationSection}>
        <Text style={styles.estimationTitle}>Estimasi Proyek</Text>
        <View style={styles.estimationRow}>
          <Text style={styles.estimationLabel}>Estimasi Harga:</Text>
          <Text style={styles.estimationValue}>Rp {data?.estimatedPrice?.toLocaleString() || '-'}</Text>
        </View>
        <View style={styles.estimationRow}>
          <Text style={styles.estimationLabel}>Estimasi Durasi:</Text>
          <Text style={styles.estimationValue}>{data?.estimatedDuration ? `${data.estimatedDuration} hari` : '-'}</Text>
        </View>
      </View>

      <Text style={styles.thankyouNote}>Terima Kasih Atas Kepercayaan Anda!</Text>
      <Text style={styles.footer}>
        Invoice ini dibuat otomatis berdasarkan informasi yang Anda berikan.
        Untuk informasi lebih lanjut, silakan hubungi tim kami di contact@zktechno.com atau +62 812 3456 7890.
        © {new Date().getFullYear()} ZK Techno Solutions. All rights reserved.
      </Text>
    </Page>
  </Document>
);

const InvoicePage: React.FC = () => {
  const router = useRouter();
  const [projectData, setProjectData] = useState<any>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const data = localStorage.getItem('projectSubmission');
    if (data) {
      setProjectData(JSON.parse(data));
    } else {
      // Redirect back to hire page if no data
      router.push('/hire');
    }
  }, [router]);
  
  // Format tech stack for display
  const formatTechStack = (techStack: any) => {
    if (typeof techStack === 'string') {
      return techStack;
    } else if (Array.isArray(techStack)) {
      return techStack.join(', ');
    }
    return '-';
  };

  if (!projectData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <button 
                onClick={() => router.push('/hire')} 
                className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Kembali
              </button>
            </div>
            {isClient && (
              <PDFDownloadLink 
                document={<InvoicePDF data={projectData} />} 
                fileName={`invoice-${projectData?.projectInfo?.title || 'project'}.pdf`}
                className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                {({ blob, url, loading, error }) => 
                  loading ? 
                    'Menyiapkan PDF...' : 
                    <>
                      <Download className="w-5 h-5 mr-2" />
                      Download PDF
                    </>
                }
              </PDFDownloadLink>
            )}
          </div>

          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Terima Kasih!</h1>
            <p className="text-gray-600 mt-2">Permintaan proyek Anda telah berhasil dikirim. Tim kami akan menghubungi Anda dalam 24 jam.</p>
          </div>

          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Invoice Proyek</h2>
            
            {/* Client Information */}
            <div className="mb-8">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Informasi Klien</h3>
              <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Nama</p>
                  <p className="font-medium">{projectData?.clientInfo?.name || '-'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">{projectData?.clientInfo?.email || '-'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Telepon</p>
                  <p className="font-medium">{projectData?.clientInfo?.phone || '-'}</p>
                </div>
                {projectData?.clientInfo?.company && (
                  <div>
                    <p className="text-sm text-gray-500">Perusahaan</p>
                    <p className="font-medium">{projectData.clientInfo.company}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Project Details */}
            <div className="mb-8">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Detail Proyek</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-500">Judul Proyek</p>
                    <p className="font-medium">{projectData?.projectInfo?.title || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Jenis Proyek</p>
                    <p className="font-medium">{projectData?.projectInfo?.type || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Budget</p>
                    <p className="font-medium">{projectData?.projectInfo?.budget || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Timeline</p>
                    <p className="font-medium">{projectData?.projectInfo?.timeline || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Prioritas</p>
                    <p className="font-medium">{projectData?.projectInfo?.priority || '-'}</p>
                  </div>
                  {projectData?.projectInfo?.techStack && (
                    <div>
                    <p className="text-sm text-gray-500">Tech Stack</p>
                    <p className="font-medium">{formatTechStack(projectData.projectInfo.techStack)}</p>
                  </div>
                  )}
                  {projectData?.projectInfo?.workModel && (
                    <div>
                      <p className="text-sm text-gray-500">Model Kerja</p>
                      <p className="font-medium">{projectData.projectInfo.workModel}</p>
                    </div>
                  )}
                </div>

                {projectData?.projectInfo?.description && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-500">Deskripsi Proyek</p>
                    <p className="font-medium whitespace-pre-line">{projectData.projectInfo.description}</p>
                  </div>
                )}

                {projectData?.projectInfo?.features && projectData.projectInfo.features.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-500 mb-2">Fitur yang Dibutuhkan</p>
                    <div className="flex flex-wrap gap-2">
                      {projectData.projectInfo.features.map((feature: string, index: number) => (
                        <span key={index} className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {projectData?.projectInfo?.additionalNotes && (
                  <div>
                    <p className="text-sm text-gray-500">Catatan Tambahan</p>
                    <p className="font-medium whitespace-pre-line">{projectData.projectInfo.additionalNotes}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Estimation */}
            <div className="mb-8">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Estimasi</h3>
              <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Estimasi Harga</p>
                  <p className="text-xl font-bold text-blue-600">Rp {projectData?.estimatedPrice?.toLocaleString() || '-'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Estimasi Durasi</p>
                  <p className="text-xl font-bold text-blue-600">{projectData?.estimatedDuration || '-'} hari</p>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Langkah Selanjutnya</h3>
              <ol className="space-y-4">
                <li className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold text-sm">
                      1
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="font-medium">Konsultasi Awal</p>
                    <p className="text-gray-600">Tim kami akan menghubungi Anda dalam 24 jam untuk diskusi awal.</p>
                  </div>
                </li>
                <li className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold text-sm">
                      2
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="font-medium">Proposal Resmi</p>
                    <p className="text-gray-600">Kami akan menyiapkan proposal resmi berdasarkan kebutuhan Anda.</p>
                  </div>
                </li>
                <li className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold text-sm">
                      3
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="font-medium">Pengembangan</p>
                    <p className="text-gray-600">Setelah persetujuan, kami akan mulai mengembangkan proyek Anda.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoicePage;