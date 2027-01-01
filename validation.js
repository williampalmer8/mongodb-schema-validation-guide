db.createCollection('users', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['email', 'name'],
      properties: {
        email: { bsonType: 'string', pattern: '^.+@.+$' },
        name: { bsonType: 'string', minLength: 1 }
      }
    }
  },
  validationAction: 'error'
});
