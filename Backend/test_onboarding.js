import fs from 'fs';

async function testSubmit() {
  fs.writeFileSync('test1.jpg', 'fake image 1');
  fs.writeFileSync('test2.jpg', 'fake image 2');

  const form = new FormData();
  form.append('student_id', '44');
  form.append('name', 'yusra_test_college');
  form.append('university', 'testuni');
  form.append('city', 'testcity');
  form.append('state', 'teststate');
  form.append('country', 'testcountry');
  form.append('code', 'TEST-1234');
  form.append('email_domain', 'test.edu');
  form.append('type', 'Private');
  form.append('admin_name', 'yusra');
  form.append('designation', 'Principal');
  form.append('official_email', 'admin@test.edu');
  form.append('address_line', '123 test street');
  form.append('pincode', '123456');

  // append files using Blob
  const blob1 = new Blob([fs.readFileSync('test1.jpg')], { type: 'image/jpeg' });
  const blob2 = new Blob([fs.readFileSync('test2.jpg')], { type: 'image/jpeg' });
  
  form.append('idProof', blob1, 'test1.jpg');
  form.append('authLetter', blob2, 'test2.jpg');

  try {
    const res = await fetch('http://localhost:3000/api/institution_admin/onboarding', {
      method: 'POST',
      body: form
    });
    const data = await res.json();
    console.log('Status:', res.status);
    console.log('Response:', data);
  } catch (err) {
    console.error('Fetch Error:', err);
  } finally {
    fs.unlinkSync('test1.jpg');
    fs.unlinkSync('test2.jpg');
  }
}

testSubmit();
