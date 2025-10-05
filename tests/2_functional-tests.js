const chaiHttp = require('chai-http');
const chai = require('chai');
const assert = chai.assert;
const server = require('../server');

chai.use(chaiHttp);

let createdDate;
let updatedDate;
let createdId;

suite('Functional Tests', function() {
  suite('Create issue', function() {
    test('Test POST with every field', function(done) {
        chai
            .request(server)
            .keepOpen()
            .post('/api/issues/apitest')
            .send({
                issue_title: 'Test title',
                issue_text: 'Test text',
                created_by: 'Test Personson',
                assigned_to: 'Test Persondotter',
                status_text: 'Test status' 
            })
            .end(function (err, res) {
                assert.equal(res.status, 200, 'Response status should be 200');
                assert.equal(res.type, 'application/json');
                assert.isNotNull(res.body._id, '_id should be created');
                createdId = res.body._id;
                assert.equal(res.body.issue_title, 'Test title');
                assert.equal(res.body.issue_text, 'Test text');
                assert.match(res.body.created_on, /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z/);
                createdDate = res.body.created_on;
                assert.match(res.body.updated_on, /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z/);
                updatedDate = res.body.updated_on;
                assert.equal(res.body.created_by, 'Test Personson');
                assert.equal(res.body.assigned_to, 'Test Persondotter');
                assert.equal(res.body.open, true);
                assert.equal(res.body.status_text, 'Test status');
                done();
            });
    });

    test('Test POST with only required fields', function(done) {
        chai
            .request(server)
            .keepOpen()
            .post('/api/issues/apitest')
            .send({
                issue_title: 'Test title',
                issue_text: 'Test text',
                created_by: 'Test Personson',
                assigned_to: '',
                status_text: '' 
            })
            .end(function (err, res) {
                assert.equal(res.status, 200, 'Response status should be 200');
                assert.equal(res.type, 'application/json');
                assert.isNotNull(res.body._id, '_id should be created');
                assert.equal(res.body.issue_title, 'Test title');
                assert.equal(res.body.issue_text, 'Test text');
                assert.match(res.body.created_on, /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z/);
                assert.match(res.body.updated_on, /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z/);
                assert.equal(res.body.created_by, 'Test Personson');
                assert.equal(res.body.assigned_to, '');
                assert.equal(res.body.open, true);
                assert.equal(res.body.status_text, '');
                done();
            });
    });

    test('Test POST missing required fiels', function(done) {
        chai
            .request(server)
            .keepOpen()
            .post('/api/issues/apitest')
            .send({
                issue_title: 'Test title',
                issue_text: '',
                created_by: 'Test Personson',
                assigned_to: 'Test Persondotter',
                status_text: 'Test status' 
            })
            .end(function (err, res) {
                assert.equal(res.status, 200, 'Response status should be 200');
                assert.equal(res.type, 'application/json');
                assert.equal(res.body.error, 'required field(s) missing');
                done();
            });
    });

  });
  
  suite('View issue', function() {
    test('Test GET view issues', function(done) {
        chai
            .request(server)
            .keepOpen()
            .get('/api/issues/apitest')
            .end(function (err, res) {
                assert.equal(res.status, 200, 'Response status should be 200');
                assert.isArray(res.body, 'Response should be an array');
                assert.isTrue(res.body.some(obj => obj.issue_title === 'Test title'), 'Array in response should contain an issue object with an issue_title key');
                done();
            });
    });

    test('Test GET view issues with one filter', function(done) {
        chai
            .request(server)
            .keepOpen()
            .get('/api/issues/apitest?issue_title=Test+title')
            .end(function (err, res) {
                assert.equal(res.status, 200, 'Response status should be 200');
                assert.isArray(res.body, 'Response should be an array');
                assert.isTrue(res.body.some(obj => obj.issue_title === 'Test title'), 'Array in response should contain an issue object with an issue_title key');
                done();
            });
    });

    test('Test GET view issues with multiple filters', function(done) {
        chai
            .request(server)
            .keepOpen()
            .get('/api/issues/apitest?issue_title=Test+title&created_by=Test+Personson')
            .end(function (err, res) {
                assert.equal(res.status, 200, 'Response status should be 200');
                assert.isArray(res.body, 'Response should be an array');
                assert.isTrue(res.body.some(obj => obj.issue_title === 'Test title'), 'Array in response should contain an issue object with an issue_title key');
                done();
            });
    });

  });
  
  suite('Update issue', function() {
    console.log(createdId);
    test('Test PUT updating one field', function(done) {
        chai
            .request(server)
            .keepOpen()
            .put('/api/issues/apitest')
            .send({
                _id: createdId,
                assigned_to: 'Test Personson'
            })
            .end(function (err, res) {
                assert.equal(res.status, 200, 'Response status should be 200');
                assert.equal(res.type, 'application/json');
                assert.equal(res.body.result, 'successfully updated');
                assert.equal(res.body._id, createdId);
                done();
            });
    });

    test('Test PUT updating multiple fields', function(done) {
        chai
            .request(server)
            .keepOpen()
            .put('/api/issues/apitest')
            .send({
                _id: createdId,
                created_by: 'Test Testby',
                assigned_to: 'Test Personson',
                status_text: 'Test in process'
            })
            .end(function (err, res) {
                assert.equal(res.status, 200, 'Response status should be 200');
                assert.equal(res.type, 'application/json');
                assert.equal(res.body.result, 'successfully updated');
                assert.equal(res.body._id, createdId);
                done();
            });
    })

    test('Test PUT updating field missing id', function(done) {
        chai
            .request(server)
            .keepOpen()
            .put('/api/issues/apitest')
            .send({
                assigned_to: 'Test Personson',
                status_text: 'Test in process'
            })
            .end(function (err, res) {
                assert.equal(res.status, 200, 'Response status should be 200');
                assert.equal(res.type, 'application/json');
                assert.equal(res.body.error, 'missing _id');
                done();
            });
    })

    test('Test PUT updating with no fields to update', function(done) {
        chai
            .request(server)
            .keepOpen()
            .put('/api/issues/apitest')
            .send({
                _id: createdId,
            })
            .end(function (err, res) {
                assert.equal(res.status, 200, 'Response status should be 200');
                assert.equal(res.type, 'application/json');
                assert.equal(res.body.error, 'no update field(s) sent');
                assert.equal(res.body._id, createdId);
                done();
            });
    })

    test('Test PUT updating fields with invalid id', function(done) {
        chai
            .request(server)
            .keepOpen()
            .put('/api/issues/apitest')
            .send({
                _id: 'samanamana',
                created_by: 'Test Testby',
                assigned_to: 'Test Personson',
                status_text: 'Test in process'
            })
            .end(function (err, res) {
                assert.equal(res.status, 200, 'Response status should be 200');
                assert.equal(res.type, 'application/json');
                assert.equal(res.body.error, 'could not update');
                assert.equal(res.body._id, 'samanamana');
                done();
            });
    })
  });
  
  suite('Delete issue', function() {
    test('Test DELETE issue', function(done) {
        chai
            .request(server)
            .keepOpen()
            .delete('/api/issues/apitest')
            .send({
                _id: createdId
            })
            .end(function (err, res) {
                assert.equal(res.status, 200, 'Response status should be 200');
                assert.equal(res.type, 'application/json');
                assert.equal(res.body.result, 'successfully deleted');
                assert.equal(res.body._id, createdId);
                done();
            })
    });

    test('Test DELETE issue with invalid id', function(done) {
        chai
            .request(server)
            .keepOpen()
            .delete('/api/issues/apitest')
            .send({
                _id: 'samanamana'
            })
            .end(function (err, res) {
                assert.equal(res.status, 200, 'Response status should be 200');
                assert.equal(res.type, 'application/json');
                assert.equal(res.body.error, 'could not delete');
                assert.equal(res.body._id, 'samanamana');
                done();
            })
    });

    test('Test DELETE issue with missing id', function(done) {
        chai
            .request(server)
            .keepOpen()
            .delete('/api/issues/apitest')
            .send({
                _id: ''
            })
            .end(function (err, res) {
                assert.equal(res.status, 200, 'Response status should be 200');
                assert.equal(res.type, 'application/json');
                assert.equal(res.body.error, 'missing _id');
                done();
            })
    });
  });
});
