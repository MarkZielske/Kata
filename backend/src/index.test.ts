import { describe, it, expect } from 'vitest';
import { helloWorld } from "./index"

describe('testgroup', () => {

    it('Hello World', () => {
        expect(helloWorld("World")).toBe("Hello World")
    })

})