import { Link } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'

const SignUp = () => {
  return (
    <View>
      <Text>SignUp</Text>
      <Link href={"/(auth)/sign-in"}>Sign In</Link>

      <Link href={"/"} className='mt-4 rounded bg-primary text-white p-4'>Go Back</Link>
    </View>
  )
}

export default SignUp