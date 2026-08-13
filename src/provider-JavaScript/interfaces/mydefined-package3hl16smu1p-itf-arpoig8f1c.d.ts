declare module 'mydefined:package3hl16smu1p/itf-arpoig8f1c' {
  export function fW95jmsn(a0: Res1): Res0 | undefined;
  export function fFeepzhp(a0: Result<Res1, string>): Res1;
  /**
   * # Variants
   * 
   * ## `"e0"`
   * 
   * ## `"e1"`
   * 
   * ## `"e2"`
   * 
   * ## `"e3"`
   * 
   * ## `"e4"`
   */
  export type Enmijnvgf = 'e0' | 'e1' | 'e2' | 'e3' | 'e4';
  export type Result<T, E> = { tag: 'ok', val: T } | { tag: 'err', val: E };
  
  export class Res0 {
    constructor(name: string)
    getName(): string;
    mLqc38hy(a0: Result<Array<Res0>, string>): Res0;
    mMr3xkxw(a0: Array<Res2 | undefined>): Res2;
    static sYdocuzr(a0: Result<Res1, string>): string;
    static sU3jqip9(a0: [Res1, string], a1: string): Res0;
  }
  
  export class Res1 {
    constructor(name: string)
    getName(): string;
    mF1eyy37(a0: string, a1: string): Res2;
    mYvhs1k3(a0: string): string;
    mI6l6gt6(a0: Res2): Res1;
    static sBpff5e8(a0: Res1 | undefined): string;
  }
  
  export class Res2 {
    constructor(name: string)
    getName(): string;
    mJzx272h(a0: Res2): Res0;
    mHecve6p(a0: Res2, a1: [Res0, string] | undefined): Res1;
    mXdgdzvg(a0: [Res1, string]): string;
    static sO9gd8af(a0: [Res0, string]): Res1;
  }
}
