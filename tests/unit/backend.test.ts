import {it,expect} from 'vitest';import {identity} from '../../src/backend/api';
it('normalizes username',()=>expect(identity(' Cat_Lover ')).toBe('cat_lover@players.gatto.invalid'));
it.each(['a','a@b','a b','a/b','a'.repeat(25)])('rejects invalid username %s',v=>expect(()=>identity(v)).toThrow());
