const genders = { male: 'Male', female: 'Female', other: 'Other' } as const

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const data = await readValidBody(event, userFormSchema)

  const notionUser = (await notion.pages.retrieve({ page_id: user!.id })) as unknown as NotionUser

  await notion.pages.update({
    page_id: notionUser.id,
    properties: {
      Name: { type: 'title', title: [{ type: 'text', text: { content: data.name } }] },
      DOB: { type: 'date', date: { start: data.dob } },
      Gender: { type: 'select', select: { name: genders[data.gender] } },
      Phone: { type: 'phone_number', phone_number: data.phone },
      ...(notionUser.properties.Status.status.name === 'Unfilled' && { Status: { type: 'status' as const, status: { name: 'Filled' } } }),
    },
  })

  await setUserSession(event, { user: { ...user!, name: data.name, isProfileComplete: true } })

  return { status: 'OK' }
})