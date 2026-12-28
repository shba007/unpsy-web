export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const { properties } = (await notion.pages.retrieve({ page_id: user!.id })) as unknown as NotionUser

  return {
    name: notionTextStringify(properties.Name.title),
    dob: properties.DOB?.date?.start ?? '',
    gender: (properties.Gender?.select?.name.toLowerCase() ?? 'male') as 'male' | 'female' | 'other',
    phone: properties.Phone?.phone_number ?? '',
  }
})