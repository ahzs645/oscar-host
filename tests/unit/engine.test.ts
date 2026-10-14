import { describe, expect, it } from 'vitest';
import { createOscarDataEngine } from '../../src/engine';

const patients = [{ chart: 'a', first: 'Alex', last: 'Training', dob: '1984.06.15' }, { chart: 'b', first: 'Sam', last: 'Example', status: 'LU' }];
describe('synthetic OSCAR data engine', () => {
  it('queries reviewed demographic fields and scopes saved copies to their patient', () => {
    const engine = createOscarDataEngine(patients);
    expect(engine.queryPatients({ query: 'sam', status: 'inactive' }).map(item => item.chart)).toEqual(['b']);
    expect(engine.queryPatients({ query: '1984-06', mode: 'dob' }).map(item => item.chart)).toEqual(['a']);
    const id = engine.reserveFormId();
    const input = { windowId: id, chart: 'a', presetKey: 'intake', name: 'Intake', values: { subject: ['Visit'], reason: ['Original'], dob: ['1984-06-15'] } };
    engine.saveEForm(input);
    input.values.reason = ['Edited']; input.values.dob = [''];
    const copy = engine.saveEForm(input);
    expect(copy.id).not.toBe(id);
    expect(engine.listSavedForms('a')).toHaveLength(2);
    expect(engine.getSavedForm('a', id)?.values.reason).toEqual(['Original']);
    expect(engine.getSavedForm('a', copy.id)?.values.dob).toEqual(['']);
    expect(engine.getSavedForm('b', id)).toBeNull();
    expect(engine.listSavedForms('b')).toEqual([]);
    const fetched = engine.getSavedForm('a', id)!; fetched.values.reason[0] = 'External mutation';
    expect(engine.getSavedForm('a', id)?.values.reason).toEqual(['Original']);
  });
  it('shares templates, rejects duplicates, and isolates notes without a UI', () => {
    const engine = createOscarDataEngine(patients);
    const template = { name: 'Imported', htmlFilename: 'intake.html', html: '<form>Example</form>' };
    const id = engine.installTemplate(template);
    expect(engine.getTemplate(id)).toEqual(template);
    expect(() => engine.installTemplate({ ...template, name: 'Renamed' })).toThrow('already installed');
    engine.addNote('a', 'Local note');
    expect(engine.listNotes('a')).toEqual(['Local note']);
    expect(engine.listNotes('b')).toEqual([]);
    expect(() => engine.addNote('missing', 'Note')).toThrow('Unknown');
  });
});
