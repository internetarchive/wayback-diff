// react-router v7 uses TextEncoder, which jsdom does not provide.
import { TextEncoder, TextDecoder } from 'util';

Object.assign(globalThis, { TextEncoder, TextDecoder });
