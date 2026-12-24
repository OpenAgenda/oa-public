'use strict';

const cloneError = require('../utils/cloneError');
const SentryTransport = require('../transports/SentryTransport');

describe('cloneError', () => {
  it('keeps what the error is and carries', () => {
    const error = Object.assign(new TypeError('failed'), { code: 'E_FAILED' });
    const clone = cloneError(error);

    expect(clone).not.toBe(error);
    expect(clone).toBeInstanceOf(TypeError);
    expect(clone.code).toBe('E_FAILED');
    expect(clone.message).toBe('failed');
    expect(clone.stack).toBe(error.stack);
  });

  it('keeps the cause', () => {
    const cause = new Error('lock wait timeout');
    expect(cloneError(new Error('failed', { cause })).cause).toBe(cause);
  });

  it('keeps the errors of an AggregateError', () => {
    const error = new AggregateError([
      new Error('::1 refused'),
      new Error('127.0.0.1 refused'),
    ]);
    expect(cloneError(error).errors).toBe(error.errors);
  });

  it('adds no cause to an error without one', () => {
    expect('cause' in cloneError(new Error('failed'))).toBe(false);
  });

  // SentryTransport puts the message of the log in front of the error's.
  it('gives a fetch timeout a message that can be changed', () => {
    const clone = cloneError(new DOMException('timed out', 'TimeoutError'));
    expect(clone.name).toBe('TimeoutError');
    expect(clone.message).toBe('timed out');

    clone.message = `no answer: ${clone.message}`;
    expect(clone.message).toBe('no answer: timed out');
  });
});

describe('SentryTransport', () => {
  it('captures the cause along with the message of the log', () => {
    const captured = [];
    const transport = new SentryTransport({
      sentry: {
        withScope: (fn) =>
          fn({
            setLevel() {},
            setTag() {},
            setContext() {},
            addEventProcessor() {},
          }),
        captureException: (error) => captured.push(error),
      },
    });
    const cause = new Error('lock wait timeout');

    transport.log(
      'error',
      'sign-out failed',
      { error: new Error('not revoked', { cause }) },
      () => {},
    );

    expect(captured).toHaveLength(1);
    expect(captured[0].message).toBe('sign-out failed Error: not revoked');
    expect(captured[0].cause).toBe(cause);
  });
});
