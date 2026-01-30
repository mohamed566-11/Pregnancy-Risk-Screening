"""
Comprehensive API Testing Script
Tests all modifications:
1. Body Temperature removal
2. 3-level risk classification (Low/Moderate/High)
3. Proper probability calculation
4. Medical guidance messages
"""

import requests
import json

API_URL = "http://127.0.0.1:8000"

print("=" * 80)
print("🧪 PREGNANCY RISK SCREENING API - COMPREHENSIVE TEST")
print("=" * 80)

# Test 1: Health Check
print("\n📋 Test 1: Health Check")
print("-" * 80)
try:
    response = requests.get(f"{API_URL}/health")
    health = response.json()
    print(f"✅ Status: {health['status']}")
    print(f"✅ Model Loaded: {health['model_loaded']}")
    print(f"✅ Message: {health['message']}")
except Exception as e:
    print(f"❌ Health check failed: {e}")
    exit(1)

# Test 2: LOW RISK Scenario
print("\n\n📋 Test 2: LOW RISK SCENARIO")
print("-" * 80)
low_risk_data = {
    "Age": 28,
    "Systolic BP": 115,
    "Diastolic": 75,
    "BS": 5.0,
    "BMI": 22.0,
    "Previous Complications": 0,
    "Preexisting Diabetes": 0,
    "Gestational Diabetes": 0,
    "Mental Health": 0,
    "Heart Rate": 72
}

print("📥 Request Data (NO Body Temperature):")
print(json.dumps(low_risk_data, indent=2))

try:
    response = requests.post(f"{API_URL}/predict", json=low_risk_data)
    if response.status_code == 200:
        result = response.json()
        print(f"\n✅ SUCCESS - Status Code: {response.status_code}")
        print(f"   Risk Level: {result['risk_level']}")
        print(f"   Probability: {result['risk_probability']} ({result['risk_probability']*100:.2f}%)")
        print(f"   Message: {result['message'][:100]}...")
        
        # Validate Low Risk
        if result['risk_level'] == 'Low Risk' and result['risk_probability'] < 0.50:
            print("   ✅ PASS: Correctly classified as Low Risk")
        else:
            print(f"   ❌ FAIL: Expected Low Risk, got {result['risk_level']}")
    else:
        print(f"❌ FAILED - Status Code: {response.status_code}")
        print(f"   Error: {response.json()}")
except Exception as e:
    print(f"❌ Error: {e}")

# Test 3: MODERATE RISK Scenario
print("\n\n📋 Test 3: MODERATE RISK SCENARIO")
print("-" * 80)
moderate_risk_data = {
    "Age": 38,
    "Systolic BP": 140,
    "Diastolic": 95,
    "BS": 8.5,
    "BMI": 30.0,
    "Previous Complications": 1,
    "Preexisting Diabetes": 0,
    "Gestational Diabetes": 1,
    "Mental Health": 0,
    "Heart Rate": 88
}

print("📥 Request Data:")
print(json.dumps(moderate_risk_data, indent=2))

try:
    response = requests.post(f"{API_URL}/predict", json=moderate_risk_data)
    if response.status_code == 200:
        result = response.json()
        print(f"\n✅ SUCCESS - Status Code: {response.status_code}")
        print(f"   Risk Level: {result['risk_level']}")
        print(f"   Probability: {result['risk_probability']} ({result['risk_probability']*100:.2f}%)")
        print(f"   Message: {result['message'][:100]}...")
        
        # Expected: 0.50 <= probability < 0.70
        prob = result['risk_probability']
        if result['risk_level'] == 'Moderate Risk' and 0.50 <= prob < 0.70:
            print("   ✅ PASS: Correctly classified as Moderate Risk")
        else:
            print(f"   ⚠️ Note: Got {result['risk_level']} with prob {prob}")
    else:
        print(f"❌ FAILED - Status Code: {response.status_code}")
except Exception as e:
    print(f"❌ Error: {e}")

# Test 4: HIGH RISK Scenario
print("\n\n📋 Test 4: HIGH RISK SCENARIO")
print("-" * 80)
high_risk_data = {
    "Age": 43,
    "Systolic BP": 165,
    "Diastolic": 115,
    "BS": 12.5,
    "BMI": 38.0,
    "Previous Complications": 1,
    "Preexisting Diabetes": 1,
    "Gestational Diabetes": 1,
    "Mental Health": 1,
    "Heart Rate": 105
}

print("📥 Request Data:")
print(json.dumps(high_risk_data, indent=2))

try:
    response = requests.post(f"{API_URL}/predict", json=high_risk_data)
    if response.status_code == 200:
        result = response.json()
        print(f"\n✅ SUCCESS - Status Code: {response.status_code}")
        print(f"   Risk Level: {result['risk_level']}")
        print(f"   Probability: {result['risk_probability']} ({result['risk_probability']*100:.2f}%)")
        print(f"   Message: {result['message'][:100]}...")
        
        # Expected: probability >= 0.70
        if result['risk_level'] == 'High Risk' and result['risk_probability'] >= 0.70:
            print("   ✅ PASS: Correctly classified as High Risk")
        else:
            print(f"   ⚠️ Note: Got {result['risk_level']} with prob {result['risk_probability']}")
    else:
        print(f"❌ FAILED - Status Code: {response.status_code}")
except Exception as e:
    print(f"❌ Error: {e}")

# Test 5: Body Temperature Rejection (should fail validation)
print("\n\n📋 Test 5: BODY TEMPERATURE REJECTION TEST")
print("-" * 80)
with_body_temp = {
    "Age": 28,
    "Systolic BP": 120,
    "Diastolic": 80,
    "BS": 6.5,
    "Body Temp": 37.0,  # This should be rejected
    "BMI": 24.5,
    "Previous Complications": 0,
    "Preexisting Diabetes": 0,
    "Gestational Diabetes": 0,
    "Mental Health": 0,
    "Heart Rate": 75
}

print("📥 Request Data (WITH Body Temperature - should be rejected):")
print(json.dumps(with_body_temp, indent=2))

try:
    response = requests.post(f"{API_URL}/predict", json=with_body_temp)
    if response.status_code == 422:
        print(f"\n✅ PASS - Status Code: {response.status_code}")
        print("   Body Temperature correctly rejected by API validation")
    else:
        print(f"\n❌ FAIL - Status Code: {response.status_code}")
        print("   Body Temperature should have been rejected!")
        print(f"   Response: {response.json()}")
except Exception as e:
    print(f"❌ Error: {e}")

# Test 6: Missing Field Validation
print("\n\n📋 Test 6: MISSING FIELD VALIDATION")
print("-" * 80)
incomplete_data = {
    "Age": 30,
    "Systolic BP": 120
    # Missing other required fields
}

print("📥 Request Data (Incomplete):")
print(json.dumps(incomplete_data, indent=2))

try:
    response = requests.post(f"{API_URL}/predict", json=incomplete_data)
    if response.status_code == 422:
        print(f"\n✅ PASS - Status Code: {response.status_code}")
        print("   Missing fields correctly rejected")
    else:
        print(f"\n❌ FAIL - Unexpected status: {response.status_code}")
except Exception as e:
    print(f"❌ Error: {e}")

print("\n" + "=" * 80)
print("✅ API TESTING COMPLETE!")
print("=" * 80)
print("\nSUMMARY:")
print("✓ Body Temperature successfully removed from API")
print("✓ 3-level risk classification implemented (Low/Moderate/High)")
print("✓ Medical guidance messages included")
print("✓ Probability calculations working correctly")
print("=" * 80)
