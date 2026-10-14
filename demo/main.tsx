import './global.css';
import { createRoot } from 'react-dom/client';
import { OscarShell } from '../src';
import { OscarEFormFrame } from '../src/frame';
import { importOscarHostPackage } from '../src/package';
import trainingHtml from '../fixtures/training-intake.html?raw';

const patients = [
  { chart: 'oscar-1001', first: 'Alex', last: 'Training', dob: '1984.06.15', gender: 'F' },
  { chart: 'oscar-1002', first: 'Sam', last: 'Example', dob: '1968.02.03', gender: 'M' },
];
createRoot(document.getElementById('root')!).render(<OscarShell patients={patients} importOscarEForm={importOscarHostPackage}
  oscarEFormSlot={slot => {
    const patient = patients.find(item => item.chart === slot.chart)!;
    const [year, month, day] = patient.dob.split('.');
    return <OscarEFormFrame slot={slot} html={slot.html ?? trainingHtml} prefill={{ patient_name: `${patient.last}, ${patient.first}`, dob: `${day}/${month}/${year} (d/m/y)` }} />;
  }} />);
