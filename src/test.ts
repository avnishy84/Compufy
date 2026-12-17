import { DOCUMENT } from '@angular/common';
import {
  COMPILER_OPTIONS,
  NgModule,
  createPlatformFactory,
  inject,
} from '@angular/core';
import { TestComponentRenderer, getTestBed } from '@angular/core/testing';
import { platformBrowser } from '@angular/platform-browser';
import { BrowserTestingModule } from '@angular/platform-browser/testing';

class DomTestComponentRenderer extends TestComponentRenderer {
  private readonly doc = inject(DOCUMENT);
  private readonly rootElements: HTMLElement[] = [];

  override insertRootElement(rootElementId: string): void {
    this.removeAllRootElements();
    const root = this.doc.createElement('div');
    root.setAttribute('id', rootElementId);
    this.doc.body.appendChild(root);
    this.rootElements.push(root);
  }

  override removeAllRootElements(): void {
    while (this.rootElements.length > 0) {
      this.rootElements.pop()?.remove();
    }
  }
}

@NgModule({
  exports: [BrowserTestingModule],
  providers: [
    { provide: TestComponentRenderer, useClass: DomTestComponentRenderer },
  ],
})
class CompufyBrowserTestingModule {}

const platformCompufyTesting = createPlatformFactory(
  platformBrowser,
  'browserTesting',
  [{ provide: COMPILER_OPTIONS, useValue: {}, multi: true }]
);

getTestBed().initTestEnvironment(
  CompufyBrowserTestingModule,
  platformCompufyTesting(),
  {
    errorOnUnknownElements: true,
    errorOnUnknownProperties: true,
  }
);
