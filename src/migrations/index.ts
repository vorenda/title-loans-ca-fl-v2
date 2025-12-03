import * as migration_20251107_183854_initial from './20251107_183854_initial';
import * as migration_20251203_133132_add_collections from './20251203_133132_add_collections';

export const migrations = [
  {
    up: migration_20251107_183854_initial.up,
    down: migration_20251107_183854_initial.down,
    name: '20251107_183854_initial',
  },
  {
    up: migration_20251203_133132_add_collections.up,
    down: migration_20251203_133132_add_collections.down,
    name: '20251203_133132_add_collections'
  },
];
