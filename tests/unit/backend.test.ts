import {it,expect} from 'vitest';import {identity,authMessage} from '../../src/backend/api';
it('normalizes username',()=>expect(identity(' Cat_Lover ')).toBe('cat_lover@example.com'));
it.each(['a','a@b','a b','a/b','a'.repeat(25)])('rejects invalid username %s',v=>expect(()=>identity(v)).toThrow());

it('hides synthetic identity in provider errors',()=>expect(authMessage(new Error('Email address "victor@example.com" is invalid'))).not.toContain('@'));
it('username collision is explained',()=>expect(authMessage(new Error('User already registered'))).toBe('Username already taken.'));
it('login failure uses username terminology',()=>expect(authMessage(new Error('Invalid login credentials'))).toBe('Incorrect username or password.'));
it('CAPTCHA failure requests fresh challenge',()=>expect(authMessage(new Error('captcha protection: request disallowed (invalid-input-response)'))).toContain('fresh challenge'));
it('activation errors do not ask for email',()=>expect(authMessage(new Error('Email not confirmed'))).not.toContain('email'));
