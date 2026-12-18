/*jslint indent2, single, unordered*/
import {create} from 'zustand';
import {emptyForm, readDraft, saveDraft, sendForm} from './form.js';

function zooStore(set, get) {
  function change(name, value) {
    const fields = {...get().fields, [name]: value};
    saveDraft(fields);
    set({fields, status: 'idle'});
  }

  function reset() {
    saveDraft(emptyForm);
    set({fields: emptyForm, status: 'idle', consent: false});
  }

  async function submit(subject) {
    if (get().status === 'sending') {
      return;
    }
    set({status: 'sending'});
    try {
      await sendForm(get().fields, subject);
      reset();
      set({status: 'success'});
    } catch {
      set({status: 'error'});
    }
  }

  return {
    fields: readDraft(),
    consent: false,
    status: 'idle',
    motion: 'closed',
    setMotion: (motion) => set({motion}),
    setConsent: (consent) => set({consent}),
    change,
    reset,
    submit
  };
}

const useZoo = create(zooStore);
export {useZoo};
