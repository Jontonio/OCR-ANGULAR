import { Component } from '@angular/core';
import * as Tesseract from 'tesseract.js';
import { createWorker } from 'tesseract.js';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'OCR';
  ocrResult = 'Recognizing...';
  imgRuta = './assets/p1.PNG';
  constructor(){
    // this.doOCR();
    const worker = createWorker({
      logger: m => console.log(m)
    });

    (async () => {
      await worker.load();
      await worker.loadLanguage('spa');
      await worker.initialize('spa');
      const { data: { text } } = await worker.recognize(this.imgRuta);
      console.log(text);
      this.ocrResult = text;
      await worker.terminate();
    })();

  }

  async doOCR() {

    Tesseract.recognize(
      this.imgRuta,
      'es',
      { logger: m => console.log(m) }
    ).then(({ data: { text } }) => {
      console.log(text);
      this.ocrResult = text
    })

  }

}
